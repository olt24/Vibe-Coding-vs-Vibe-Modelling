package gui.simulation;

import dtps.Simulation;
import gui.logic.RunComparison;
import mc.fenix.input.gemdropdowninputtypes.Option;
import umlp.jsweet.extension.annotation.Component;

import java.util.ArrayList;
import java.util.List;

@Component
public class SimulationComparison extends SimulationComparisonTOP {

  @Override
  public List<Option> getRunOptions(List<Simulation> simulations) {
    List<Option> options = new ArrayList<>();
    for (Simulation run : RunComparison.choices(simulations)) {
      options.add(new Option(RunComparison.key(run), RunComparison.choiceText(run)));
    }
    return options;
  }

  /** The run chosen for a side: none or one. */
  @Override
  public List<Simulation> getChosen(List<Simulation> simulations, String key) {
    return RunComparison.chosen(simulations, key);
  }
}
