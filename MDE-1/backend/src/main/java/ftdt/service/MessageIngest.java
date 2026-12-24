/* (c) https://github.com/MontiCore/monticore */

package ftdt.service;

import ftdt.ingest.MessageProcessor;
import ftdt.ingest.TwinState;
import org.springframework.stereotype.Component;

/**
 * Owns the single in-memory state of the six machines and the single message processor that
 * feeds it. The MQTT subscriber writes through the processor; the synchronisation of the live
 * twins (a later step) reads the state. Both are created once and never replaced.
 */
@Component
@jsweet.lang.Erased
public class MessageIngest {

  private final TwinState state = new TwinState();
  private final MessageProcessor processor = new MessageProcessor(state);

  /** The shared state of the machines. */
  public TwinState getState() {
    return state;
  }

  /** The shared processor that applies messages to {@link #getState()}. */
  public MessageProcessor getProcessor() {
    return processor;
  }
}
