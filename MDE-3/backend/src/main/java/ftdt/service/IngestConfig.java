package ftdt.service;

import ftdt.ingest.MessageProcessor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.scheduling.annotation.EnableScheduling;

/** Spring wiring of the ingestion: the one shared message processor and scheduling. */
@jsweet.lang.Erased
@Configuration
@EnableScheduling
public class IngestConfig {

  /** The single message processor (and so the single twin state) of the backend. */
  @Bean
  public MessageProcessor messageProcessor() {
    return new MessageProcessor();
  }
}
