package dtps.replay;

/** A connection or publish attempt failed; it may succeed later. */
class PublisherException extends Exception {

  PublisherException(String message) {
    super(message);
  }

  PublisherException(String message, Throwable cause) {
    super(message, cause);
  }
}
