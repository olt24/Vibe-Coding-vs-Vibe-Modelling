/* (c) https://github.com/MontiCore/monticore */

package gui.monitoring;

import umlp.jsweet.extension.annotation.Component;

import java.util.function.Consumer;

@Component()
public class MachineEntry extends MachineEntryTOP {

  @Override
  public Consumer<Void> openDetails() {
    return event -> setDetailsOpen(true);
  }

  @Override
  public Consumer<Void> closeDetails() {
    return event -> setDetailsOpen(false);
  }
}
