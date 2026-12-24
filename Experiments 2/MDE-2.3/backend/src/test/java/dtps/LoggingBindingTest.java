package dtps;

import org.junit.jupiter.api.Test;
import org.slf4j.LoggerFactory;
import org.slf4j.helpers.NOPLoggerFactory;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class LoggingBindingTest {

  @Test
  void logMessagesAreNotDiscarded() {
    assertFalse(LoggerFactory.getILoggerFactory() instanceof NOPLoggerFactory);
    assertTrue(LoggerFactory.getLogger(LoggingBindingTest.class).isInfoEnabled());
  }
}
