package ftdt.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.MachineState;
import ftdt.ingest.MessageProcessor;
import ftdt.ingest.TwinValues;
import java.nio.charset.StandardCharsets;
import java.time.LocalDateTime;
import org.junit.jupiter.api.Test;

/** The message path of the subscriber, without a broker. */
class MqttSubscriberHandleTest {

  private static final String HB = "PLC/Island 1/HighBay/HighBay01/measurements/output/";
  private static final String HB_EXEC = "PLC/Island 1/HighBay/HighBay01/internal/x/isExecuting";

  private final MessageProcessor processor = new MessageProcessor();
  private final MqttSubscriber subscriber =
      new MqttSubscriber(processor, "tcp://localhost:1883");

  private static byte[] json(String value) {
    return ("{\"value\": " + value + ", \"timestamp\": \"2025-05-12T11:59:13.9+00:00Z\"}")
        .getBytes(StandardCharsets.UTF_8);
  }

  @Test
  void validMessagesAreAppliedAndCounted() {
    subscriber.handle(HB + "highbayActUp", json("true"));
    subscriber.handle(HB + "highbayActDown", json("true"));
    assertTrue(processor.state().get("HighBay01").cantileverUp());
    assertTrue(processor.state().get("HighBay01").cantileverDown());
    assertEquals(2, subscriber.stats().processed());
    assertEquals(0, subscriber.stats().ignored());
    assertEquals(2, subscriber.stats().total());
  }

  @Test
  void messagesAreAppliedInTheOrderOfHandling() {
    for (int i = 0; i < 1000; i++) {
      subscriber.handle(HB_EXEC, json(i % 2 == 0 ? "true" : "false"));
    }
    // 1000 alternating messages give 1000 transitions only if none was lost or swapped
    assertEquals(1000, processor.state().stateTransitions("HighBay01"));
    assertEquals(MachineState.IDLE, processor.state().get("HighBay01").state());
    assertEquals(1000, subscriber.stats().processed());
  }

  @Test
  void invalidMessageBetweenValidOnesOnlyChangesTheIgnoredCount() {
    subscriber.handle(HB + "highbayActUp", json("true"));
    subscriber.handle("garbage", "{{ not json".getBytes(StandardCharsets.UTF_8));
    subscriber.handle(HB + "highbayActDown", json("true"));
    subscriber.handle(HB + "highbayActDown", null);
    TwinValues hb = processor.state().get("HighBay01");
    assertTrue(hb.cantileverUp());
    assertTrue(hb.cantileverDown());
    assertEquals(2, subscriber.stats().processed());
    assertEquals(2, subscriber.stats().ignored());
    assertEquals(4, subscriber.stats().total());
    assertEquals(subscriber.stats().total(),
        subscriber.stats().processed() + subscriber.stats().ignored());
  }

  @Test
  void payloadIsDecodedAsUtf8() {
    byte[] payload = ("{\"value\": \"\\\"COMMAND SORTING 4 EJECT [<Color.RED: 1>]\\\" äöü\"}")
        .getBytes(StandardCharsets.UTF_8);
    subscriber.handle("PLC/Island 1/SortingLine/SortingLine01/events/received/command", payload);
    assertEquals(ftdt.Colour.RED, processor.state().get("SortingLine01").colorPresent());
  }

  @Test
  void arrivalTimeIsTakenWhenTheMessageIsHandled() {
    LocalDateTime before = LocalDateTime.now();
    subscriber.handle(HB + "highbayActUp", json("true"));
    LocalDateTime after = LocalDateTime.now();
    LocalDateTime t = processor.state().get("HighBay01").timestamp();
    assertNotNull(t);
    assertFalse(t.isBefore(before));
    assertFalse(t.isAfter(after));
  }

  @Test
  void springContextGivesOneSharedProcessor() {
    try (org.springframework.context.annotation.AnnotationConfigApplicationContext ctx =
        new org.springframework.context.annotation.AnnotationConfigApplicationContext(
            IngestConfig.class)) {
      MessageProcessor first = ctx.getBean(MessageProcessor.class);
      MessageProcessor second = ctx.getBean(MessageProcessor.class);
      assertSame(first, second);
      assertSame(first.state(), second.state());
      // a subscriber built from the bean works on that shared state
      MqttSubscriber s = new MqttSubscriber(first, "tcp://localhost:1883");
      s.handle(HB + "highbayActUp", json("true"));
      assertTrue(second.state().get("HighBay01").cantileverUp());
    }
  }

  @Test
  void startsNotConnectedAndCountLoggingNeverThrows() {
    assertFalse(subscriber.isConnected());
    subscriber.logCounts();
  }
}
