package ftdt.service;

import com.github.dockerjava.api.DockerClient;
import com.github.dockerjava.api.model.ExposedPort;
import com.github.dockerjava.api.model.PortBinding;
import com.github.dockerjava.api.model.Ports;
import java.io.IOException;
import java.net.ServerSocket;
import java.util.function.BooleanSupplier;
import org.testcontainers.DockerClientFactory;
import org.testcontainers.containers.GenericContainer;
import org.testcontainers.containers.wait.strategy.Wait;

/**
 * Test helper: an Eclipse Mosquitto 2 broker (anonymous listener) in a Docker container on a
 * fixed local port, so that it can be stopped and started again under the same address.
 */
final class MosquittoBroker implements AutoCloseable {

  private final int port;
  private final GenericContainer<?> container;
  private boolean created;

  MosquittoBroker() {
    this.port = freePort();
    this.container = new GenericContainer<>("eclipse-mosquitto:2")
        .withCommand("mosquitto", "-c", "/mosquitto-no-auth.conf")
        .withExposedPorts(1883)
        .withCreateContainerCmdModifier(cmd -> cmd.getHostConfig().withPortBindings(
            new PortBinding(Ports.Binding.bindPort(port), new ExposedPort(1883))))
        .waitingFor(Wait.forLogMessage(".*mosquitto version .* running.*", 1));
  }

  /** Whether a Docker environment is available (the broker tests are skipped otherwise). */
  static boolean dockerAvailable() {
    try {
      return DockerClientFactory.instance().isDockerAvailable();
    } catch (Throwable t) {
      return false;
    }
  }

  String url() {
    return "tcp://localhost:" + port;
  }

  /** Creates and starts the container the first time. */
  void start() {
    container.start();
    created = true;
  }

  /** Stops the running container without removing it. */
  void pause() {
    docker().stopContainerCmd(container.getContainerId()).exec();
  }

  /** Starts the stopped container again on the same port. */
  void resume() {
    docker().startContainerCmd(container.getContainerId()).exec();
  }

  private static DockerClient docker() {
    return DockerClientFactory.instance().client();
  }

  @Override
  public void close() {
    if (created) {
      container.stop();
    }
  }

  private static int freePort() {
    try (ServerSocket s = new ServerSocket(0)) {
      return s.getLocalPort();
    } catch (IOException e) {
      throw new IllegalStateException(e);
    }
  }

  /** Waits until the condition holds or fails after the timeout. */
  static void await(String what, long timeoutMillis, BooleanSupplier condition)
      throws InterruptedException {
    long end = System.currentTimeMillis() + timeoutMillis;
    while (!condition.getAsBoolean()) {
      if (System.currentTimeMillis() > end) {
        throw new AssertionError("Timed out waiting for: " + what);
      }
      Thread.sleep(50);
    }
  }
}
