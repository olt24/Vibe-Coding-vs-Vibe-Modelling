/* (c) https://github.com/MontiCore/monticore */

package gui.simulation;

import dtps.Simulation;
import dtps.SimulationState;
import gui.logic.RunListing;
import mc.fenix.input.gemdropdowninputtypes.Option;
import umlp.jsweet.extension.annotation.Component;

import java.util.ArrayList;
import java.util.List;
import java.util.function.Consumer;

@Component()
public class RunList extends RunListTOP {

  private List<Option> filters;
  private List<Option> keys;
  private List<Option> directions;

  @Override
  public List<Option> filterOptions() {
    if (filters == null) {
      filters = new ArrayList<>();
      filters.add(new Option(RunListing.ALL, "all"));
      filters.add(new Option(RunListing.RUNNING, "running"));
      filters.add(new Option(RunListing.FINISHED, "finished"));
      filters.add(new Option(RunListing.FAILED, "failed"));
    }
    return filters;
  }

  @Override
  public List<Option> sortOptions() {
    if (keys == null) {
      keys = new ArrayList<>();
      keys.add(new Option(RunListing.BY_START, "start time"));
      keys.add(new Option(RunListing.BY_STATUS, "status"));
      keys.add(new Option(RunListing.BY_NAME, "name"));
    }
    return keys;
  }

  @Override
  public List<Option> directionOptions() {
    if (directions == null) {
      directions = new ArrayList<>();
      directions.add(new Option(RunListing.DESCENDING, "descending"));
      directions.add(new Option(RunListing.ASCENDING, "ascending"));
    }
    return directions;
  }

  @Override
  public Consumer<Simulation> showDetails() {
    return run -> {
      setSelectedId(run.getSimulationId());
      setDetailsOpen(true);
    };
  }

  @Override
  public Consumer<Void> closeDetails() {
    return event -> setDetailsOpen(false);
  }

  /** The run with the identifier, as a list of one, or an empty list. */
  @Override
  public List<Simulation> chosenRuns(List<Simulation> simulations, String simulationId) {
    List<Simulation> chosen = new ArrayList<>();
    if (simulations != null) {
      for (Simulation run : simulations) {
        if (run.getSimulationId().equals(simulationId)) {
          chosen.add(run);
        }
      }
    }
    return chosen;
  }

  @Override
  public List<String> groups(String sortKey, String direction) {
    return RunListing.groups(sortKey, direction);
  }

  @Override
  public List<Simulation> ordered(List<Simulation> simulations, String sortKey, String direction) {
    return RunListing.ordered(simulations, sortKey, direction);
  }

  @Override
  public Boolean isShown(SimulationState state, String statusFilter, String group) {
    return RunListing.isShown(state, statusFilter, group);
  }
}
