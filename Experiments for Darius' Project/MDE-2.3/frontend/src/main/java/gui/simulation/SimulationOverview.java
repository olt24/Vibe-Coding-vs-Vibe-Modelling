package gui.simulation;

import dtps.Simulation;
import gui.logic.RunConfigFile;
import gui.logic.RunList;
import mc.fenix.input.gemdropdowninputtypes.Option;
import umlp.backendrte.command.CommandManager;
import umlp.jsweet.extension.annotation.Component;

import java.util.ArrayList;
import java.util.List;
import java.util.function.Consumer;

@Component
public class SimulationOverview extends SimulationOverviewTOP {

  /**
   * The rows of the list. A view is evaluated again when a domain object changes that it was given or that a
   * loop of the component class walks over; the plain helper {@link RunList} registers nothing. So the runs
   * are walked over here, which makes a change of status filter and sort the list anew.
   */
  @Override
  public List<Simulation> getShownRuns(List<Simulation> simulations, String statusFilter, String sortBy,
                                       String sortDirection) {
    if (simulations != null) {
      for (Simulation run : simulations) {
        getStatusText(run);
      }
    }
    return RunList.shown(simulations, statusFilter, sortBy, sortDirection);
  }

  @Override
  public String getSimulationId(Simulation run) {
    return run.getSimulationId();
  }

  @Override
  public String getStatusText(Simulation run) {
    return RunList.statusText(run);
  }

  @Override
  public String getName(Simulation run) {
    return run.getName();
  }

  @Override
  public String getDurationText(Simulation run) {
    return "" + run.getDuration();
  }

  @Override
  public String getMachineCountText(Simulation run) {
    return "" + run.getCountMachines();
  }

  @Override
  public String getConsumptionText(Simulation run) {
    return "" + run.getTotalConsumption();
  }

  @Override
  public String getModeText(Simulation run) {
    return RunList.modeText(run.isFullSimulation());
  }

  @Override
  public Consumer<Void> openDetails(Simulation run) {
    return event -> {
      setSelectedId(run.getGemId());
      setDetailsOpen(true);
    };
  }

  @Override
  public Consumer<Void> closeDetails() {
    return event -> setDetailsOpen(false);
  }

  /** The run whose details the dialog shows: none or one. */
  @Override
  public List<Simulation> getSelectedRuns(List<Simulation> simulations, Long selectedId) {
    return RunList.withId(simulations, selectedId);
  }

  /** Starts a run from the text of a picked file at once, or says why none can be started (SIM-9). */
  @Override
  public Consumer<String> importFile() {
    return text -> {
      RunConfigFile.Content content = configFile().read(text);
      setImportMessage(content.problem);
      if (content.problem.isEmpty()) {
        CommandManager.executeCommand(content.form.startCommand());
      }
    };
  }

  @Override
  public Boolean hasImportMessage(String importMessage) {
    return importMessage != null && !importMessage.isEmpty();
  }

  /** Reads files; tests replace the reader, whose JSON parser is the browser's. */
  protected RunConfigFile configFile() {
    return new RunConfigFile();
  }

  @Override
  public List<Option> getFilterOptions() {
    List<Option> options = new ArrayList<>();
    options.add(new Option(RunList.ALL, "all"));
    options.add(new Option(RunList.RUNNING, "running"));
    options.add(new Option(RunList.FINISHED, "finished"));
    options.add(new Option(RunList.FAILED, "failed"));
    return options;
  }

  @Override
  public List<Option> getSortOptions() {
    List<Option> options = new ArrayList<>();
    options.add(new Option(RunList.BY_START_TIME, "start time"));
    options.add(new Option(RunList.BY_STATUS, "status"));
    options.add(new Option(RunList.BY_NAME, "name"));
    return options;
  }

  @Override
  public List<Option> getDirectionOptions() {
    List<Option> options = new ArrayList<>();
    options.add(new Option(RunList.ASCENDING, "ascending"));
    options.add(new Option(RunList.DESCENDING, "descending"));
    return options;
  }
}
