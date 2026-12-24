/* (c) https://github.com/MontiCore/monticore */

package dtps.ingestion;

/** Makes text that arrived over the network safe to log. */
@jsweet.lang.Erased
final class LogText {

  private static final int MAX_LENGTH = 200;

  private LogText() {
  }

  /** Replaces control characters, which could forge log lines, and shortens long text. */
  static String of(String text) {
    String shortened = text.length() > MAX_LENGTH ? text.substring(0, MAX_LENGTH) + "..." : text;
    return shortened.replaceAll("[\\p{Cc}\\u2028\\u2029]", "?");
  }
}
