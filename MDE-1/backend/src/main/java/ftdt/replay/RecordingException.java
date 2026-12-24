/* (c) https://github.com/MontiCore/monticore */

package ftdt.replay;

/** The recording cannot be read; the message names the file and, if known, the line. */
@jsweet.lang.Erased
public class RecordingException extends Exception {

  private static final long serialVersionUID = 1L;

  public RecordingException(String message) {
    super(message);
  }

  public RecordingException(String message, Throwable cause) {
    super(message, cause);
  }
}
