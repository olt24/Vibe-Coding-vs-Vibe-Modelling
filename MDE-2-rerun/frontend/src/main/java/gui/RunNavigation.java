package gui;

/**
 * Which views of runs were asked for. The components navigate themselves, as the router belongs to
 * them; the router of the JVM tests does nothing that a test could look at.
 */
public class RunNavigation {

  public static long lastOpened = 0;

  /** Whether the comparison of the latest runs was asked for. */
  public static boolean comparisonOpened = false;
}
