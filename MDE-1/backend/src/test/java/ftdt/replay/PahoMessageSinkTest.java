/* (c) https://github.com/MontiCore/monticore */

package ftdt.replay;

import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.concurrent.atomic.AtomicReference;
import org.junit.jupiter.api.Test;

/** The parts of the Paho sink that need no running broker. */
class PahoMessageSinkTest {

  @Test
  void publishWithoutConnectionFailsSoThePlayerCanRetry() {
    PahoMessageSink sink = new PahoMessageSink("tcp://localhost:1");
    try {
      assertThrows(PublishFailedException.class,
          () -> sink.publish(new RecordedMessage("a/b", "{}", false, 0)));
    } finally {
      sink.close();
    }
  }

  @Test
  void unsupportedBrokerUrlIsRejected() {
    assertThrows(IllegalArgumentException.class, () -> new PahoMessageSink("http://example.org"));
  }

  @Test
  void waitingForAnUnreachableBrokerCanBeInterrupted() throws Exception {
    PahoMessageSink sink = new PahoMessageSink("tcp://localhost:1");
    AtomicReference<Throwable> outcome = new AtomicReference<>();
    Thread waiter = new Thread(() -> {
      try {
        sink.awaitConnected();
      } catch (Throwable t) {
        outcome.set(t);
      }
    });
    waiter.start();

    Thread.sleep(700);
    waiter.interrupt();
    waiter.join(10_000);
    sink.close();

    assertTrue(outcome.get() instanceof InterruptedException, String.valueOf(outcome.get()));
  }
}
