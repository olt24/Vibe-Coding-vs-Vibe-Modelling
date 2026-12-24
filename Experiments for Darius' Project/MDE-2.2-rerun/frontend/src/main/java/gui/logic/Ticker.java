/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import java.util.function.Consumer;

/** Calls something again and again in the browser; on the JVM nothing happens. */
public class Ticker {

  @jsweet.lang.Replace("const call: any = tick; "
      + "return setInterval(() => (typeof call === 'function' ? call(null) : call.accept(null)), millis);")
  public static Object every(int millis, Consumer<Void> tick) {
    return null;
  }

  @jsweet.lang.Replace("clearInterval(handle);")
  public static void stop(Object handle) {
  }
}
