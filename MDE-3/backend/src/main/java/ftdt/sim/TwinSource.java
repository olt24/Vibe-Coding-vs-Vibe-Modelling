package ftdt.sim;

/**
 * What the simulated twins read from the simulation: per machine (index in process order) the
 * twin state, the name of the state-machine state, the heat level and the overheating counter.
 * Implemented by {@link SimulationEngine}; tests use a stub to show values the engine never shows
 * (the engine resets the heat to 0 at the instant it counts an overheating event).
 */
@jsweet.lang.Erased
public interface TwinSource {

  TwinState twinState(int machine);

  String stateName(int machine);

  int heatLevel(int machine);

  int overheatingCounter(int machine);
}
