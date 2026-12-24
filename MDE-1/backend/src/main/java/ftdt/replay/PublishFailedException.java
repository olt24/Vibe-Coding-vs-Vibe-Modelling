/* (c) https://github.com/MontiCore/monticore */

package ftdt.replay;

/** A message could not be delivered to the broker; the player retries it after reconnection. */
@jsweet.lang.Erased
public class PublishFailedException extends Exception {

  private static final long serialVersionUID = 1L;

  public PublishFailedException(String message, Throwable cause) {
    super(message, cause);
  }

  public PublishFailedException(String message) {
    super(message);
  }
}
