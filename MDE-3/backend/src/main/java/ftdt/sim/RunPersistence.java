package ftdt.sim;

import java.time.LocalDateTime;

/** Where run control stores runs; the production implementation is {@link RunStore}. */
@jsweet.lang.Erased
public interface RunPersistence {

  /** Stores a new active run and returns its id. */
  long create(RunParameters parameters, LocalDateTime start);

  /** Stores the results of a run and marks it ended. */
  void finish(long runId, RunResultValues results, LocalDateTime end, long realDurationMs);

  /** The database-backed implementation. */
  RunPersistence STORE = new RunPersistence() {
    @Override
    public long create(RunParameters parameters, LocalDateTime start) {
      return RunStore.createRun(parameters, start);
    }

    @Override
    public void finish(long runId, RunResultValues results, LocalDateTime end,
        long realDurationMs) {
      RunStore.finishRun(runId, results, end, realDurationMs);
    }
  };
}
