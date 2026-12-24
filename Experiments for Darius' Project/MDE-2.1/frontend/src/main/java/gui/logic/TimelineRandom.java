/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

/**
 * The Park-Miller generator of the time-planning timeline (SRS SCH-9): {@code s = (s × 48271) mod
 * 2147483647}. The state is a {@code double}: the product stays below 2^53, so the JVM and the browser
 * compute exactly the same numbers. Plain Java that also runs in the browser.
 */
public class TimelineRandom {

  public static final double MULTIPLIER = 48271;

  public static final double MODULUS = 2147483647;

  private double state;

  /** The seed must be a whole number from 1 to 2147483646, else the generator stands still. */
  public TimelineRandom(double seed) {
    this.state = seed;
  }

  /** The next state, which is the drawn number. */
  public double next() {
    state = (state * MULTIPLIER) % MODULUS;
    return state;
  }
}
