/* (c) https://github.com/MontiCore/monticore */

package ftdt.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNotSame;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.MachineState;
import java.time.LocalDateTime;
import org.junit.jupiter.api.Test;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.scheduling.annotation.EnableScheduling;

class MessageIngestTest {

  private static final String TOPIC =
      "PLC/Island 1/HighBay/HighBay01/measurements/input/isExecuting";

  @Test
  void gettersAlwaysReturnTheSameInstances() {
    MessageIngest ingest = new MessageIngest();

    assertNotNull(ingest.getState());
    assertNotNull(ingest.getProcessor());
    assertSame(ingest.getState(), ingest.getState());
    assertSame(ingest.getProcessor(), ingest.getProcessor());
    assertSame(ingest.getState(), ingest.getProcessor().getState());
  }

  @Test
  void processorWorksOnTheSharedState() {
    MessageIngest ingest = new MessageIngest();

    ingest.getProcessor().process(TOPIC, "{\"value\": true}", LocalDateTime.now());

    assertEquals(MachineState.RUNNING, ingest.getState().get("HighBay01").getState());
    assertEquals(1, ingest.getProcessor().getProcessed());
  }

  @Test
  void twoInstancesDoNotShareState() {
    MessageIngest a = new MessageIngest();
    MessageIngest b = new MessageIngest();

    a.getProcessor().process(TOPIC, "{\"value\": true}", LocalDateTime.now());

    assertNotSame(a.getState(), b.getState());
    assertEquals(MachineState.IDLE, b.getState().get("HighBay01").getState());
  }

  @Test
  void springProvidesOneSingleInstanceToEveryComponent() {
    try (AnnotationConfigApplicationContext context =
        new AnnotationConfigApplicationContext(MessageIngest.class)) {
      MessageIngest first = context.getBean(MessageIngest.class);
      MessageIngest second = context.getBean(MessageIngest.class);

      assertSame(first, second);
      assertSame(first.getProcessor(), second.getProcessor());
    }
  }

  @Test
  void schedulingIsEnabledByTheConfiguration() {
    assertTrue(SchedulingConfig.class.isAnnotationPresent(EnableScheduling.class));
    try (AnnotationConfigApplicationContext context =
        new AnnotationConfigApplicationContext(SchedulingConfig.class)) {
      assertNotNull(context.getBean(SchedulingConfig.class));
    }
  }
}
