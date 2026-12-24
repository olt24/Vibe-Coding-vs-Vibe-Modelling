package gui;

import umlp.jsweet.extension.annotation.Component;

/**
 * The marker of one package in a machine box: the variant is chosen by the colour name RED, BLUE
 * or WHITE (see {@link PackageRules#colourText}). An unknown colour draws the white variant, so
 * one variant is always drawn.
 */
@Component
public class PackageMarker extends PackageMarkerTOP {

  public Boolean isRed() {
    return "RED".equals(getColourName());
  }

  public Boolean isBlue() {
    return "BLUE".equals(getColourName());
  }

  public Boolean isWhite() {
    return !isRed() && !isBlue();
  }
}
