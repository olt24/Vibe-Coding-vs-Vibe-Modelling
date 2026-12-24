package gui;

import ftdt.FtdtManager;
import ftdt.SimulationService;

/**
 * The one way for components to get the {@code SimulationService}.
 *
 * <p>In the browser, every call of {@code FtdtManager.getSimulationService()} made while the first
 * one is still loading starts a load of its own and gets a copy of its own, and only the copy loaded
 * last hears of later changes. Bindings that read the service when a page opens would therefore stay
 * as they were. The replacement below lets all callers share the first load; the Java body is what
 * runs in JVM tests, where each client has its own manager.
 */
public class SimulationServiceAccess {

  @jsweet.lang.Async
  @jsweet.lang.Replace("const holder = <any>SimulationServiceAccess; "
      + "if (!holder.loading) { "
      + "holder.loading = FtdtManager.getSimulationService(); "
      + "holder.loading.catch(() => holder.loading = null); "
      + "} "
      + "return await holder.loading;")
  public static SimulationService service() {
    return FtdtManager.getSimulationService();
  }
}
