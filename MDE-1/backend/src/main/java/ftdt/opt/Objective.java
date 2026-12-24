/* (c) https://github.com/MontiCore/monticore */

package ftdt.opt;

/** The three goals of the parameter suggestions (SRS OPT-1); the model enum {@code Goal} mirrors them. */
@jsweet.lang.Erased
public enum Objective {
  MAX_PACKAGES_PER_HOUR,
  MIN_ENERGY_PER_HOUR,
  MIN_ENERGY_PER_PACKAGE
}
