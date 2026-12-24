/* (c) https://github.com/MontiCore/monticore */

package dtps.ingestion;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetAddress;
import java.net.ServerSocket;
import java.net.Socket;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.atomic.AtomicInteger;

/**
 * Sits between a client and the broker, so that a test can cut and restore the connection
 * without restarting the broker, and see which MQTT packets the client sends.
 */
final class BrokerRelay implements AutoCloseable {

  /** The packet types of all packets the client sent, as in the MQTT fixed header. */
  final List<Integer> clientPacketTypes = new CopyOnWriteArrayList<>();
  /** Connections the client opened while the relay was down. */
  final AtomicInteger refused = new AtomicInteger();

  private final ServerSocket server;
  private final String brokerHost;
  private final int brokerPort;
  private final List<Socket> open = new CopyOnWriteArrayList<>();
  private volatile boolean down;

  BrokerRelay(String brokerHost, int brokerPort) throws IOException {
    this.brokerHost = brokerHost;
    this.brokerPort = brokerPort;
    server = new ServerSocket(0, 50, InetAddress.getLoopbackAddress());
    daemon(this::acceptConnections);
  }

  String host() {
    return server.getInetAddress().getHostAddress();
  }

  int port() {
    return server.getLocalPort();
  }

  /** Drops the open connections and closes every new one at once. */
  void cut() {
    down = true;
    refused.set(0);
    closeOpen();
  }

  void restore() {
    down = false;
  }

  @Override
  public void close() throws IOException {
    server.close();
    closeOpen();
  }

  private void acceptConnections() {
    while (!server.isClosed()) {
      try {
        Socket client = server.accept();
        if (down) {
          refused.incrementAndGet();
          client.close();
          continue;
        }
        Socket broker = new Socket(brokerHost, brokerPort);
        open.add(client);
        open.add(broker);
        daemon(() -> forwardPackets(client, broker));
        daemon(() -> forwardBytes(broker, client));
      } catch (IOException e) {
        return;
      }
    }
  }

  /** Forwards packet by packet and notes each packet's type. */
  private void forwardPackets(Socket from, Socket to) {
    try {
      InputStream in = from.getInputStream();
      OutputStream out = to.getOutputStream();
      while (true) {
        int header = in.read();
        if (header < 0) {
          break;
        }
        var packet = new ByteArrayOutputStream();
        packet.write(header);
        int length = 0;
        for (int shift = 0; ; shift += 7) {
          int digit = in.read();
          packet.write(digit);
          length |= (digit & 0x7F) << shift;
          if ((digit & 0x80) == 0) {
            break;
          }
        }
        packet.write(in.readNBytes(length));
        clientPacketTypes.add(header >> 4);
        out.write(packet.toByteArray());
        out.flush();
      }
    } catch (IOException e) {
      // the connection was closed
    } finally {
      closeQuietly(from);
      closeQuietly(to);
    }
  }

  private static void forwardBytes(Socket from, Socket to) {
    try {
      from.getInputStream().transferTo(to.getOutputStream());
    } catch (IOException e) {
      // the connection was closed
    } finally {
      closeQuietly(from);
      closeQuietly(to);
    }
  }

  private void closeOpen() {
    open.forEach(BrokerRelay::closeQuietly);
    open.clear();
  }

  private static void closeQuietly(Socket socket) {
    try {
      socket.close();
    } catch (IOException e) {
      // nothing to do
    }
  }

  private static void daemon(Runnable task) {
    Thread thread = new Thread(task, "broker-relay");
    thread.setDaemon(true);
    thread.start();
  }
}
