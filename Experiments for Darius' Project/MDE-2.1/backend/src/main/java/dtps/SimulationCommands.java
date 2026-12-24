/* (c) https://github.com/MontiCore/monticore */

package dtps;

/**
 * The way from the generated commands to the backend's runs. The commands are translated for
 * the browser, so they may name only classes that exist there: this one and its handler
 * interface use scalars only. The backend installs a handler; in the browser there is none.
 */
public class SimulationCommands {

  /** What the three commands ask for; each answers whether it did what was asked. */
  public interface Handler {

    boolean start(String name, int speed, boolean all, String machineKeys, int errorChancePercent,
                  int nonRecoverablePercent, int maxRetries, int recoverySec, int red, int blue,
                  String packageOrder, int seed, boolean verboseLog);

    boolean stop(long simulationGemId);

    boolean restart(long simulationGemId);
  }

  private static Handler handler;

  public static void install(Handler newHandler) {
    handler = newHandler;
  }

  public static Handler handler() {
    return handler;
  }
}
