package ftdt.service;

import ftdt.ingest.MessageProcessor;
import ftdt.ingest.TwinState;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.scheduling.annotation.EnableScheduling;

/** The single in-memory twin state of the backend and the processor that feeds it. */
@Configuration
@EnableScheduling
public class IngestionConfiguration {

  @Bean
  public TwinState twinState() {
    return new TwinState();
  }

  @Bean
  public MessageProcessor messageProcessor(TwinState twinState) {
    return new MessageProcessor(twinState);
  }
}
