package gui;

import ftdt.SimPackage;

import java.util.ArrayList;
import java.util.List;

/** Ordering the tracked packages. A package that is still being loaded has no values and is left out. */
public class Packages {

  /** A fresh list of the packages, the highest ID first. */
  public static List<SimPackage> newestFirst(List<SimPackage> packages) {
    List<SimPackage> ordered = new ArrayList<>();
    if (packages != null) {
      for (SimPackage candidate : packages) {
        if (candidate.getMachineName() != null) {
          int position = 0;
          while (position < ordered.size() && ordered.get(position).getPackageId() > candidate.getPackageId()) {
            position++;
          }
          ordered.add(position, candidate);
        }
      }
    }
    return ordered;
  }
}
