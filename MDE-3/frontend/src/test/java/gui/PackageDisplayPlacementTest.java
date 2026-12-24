package gui;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import org.junit.jupiter.api.Test;

/**
 * Where the package display is wired in (SRS SIM-8, MON-2), checked on the sources because the
 * rendered tree is not available to JVM tests.
 */
class PackageDisplayPlacementTest {

  private static Path guiRoot() {
    Path p = Paths.get("src", "main", "gui", "gui");
    return Files.exists(p) ? p : Paths.get("frontend", "src", "main", "gui", "gui");
  }

  private static String read(String file) throws IOException {
    return new String(Files.readAllBytes(guiRoot().resolve(file)), StandardCharsets.UTF_8);
  }

  @Test
  void theNavigationHasAnEntryForThePackageTrackingPage() throws IOException {
    String nav = read("navigation/NavContainer.gui");
    assertTrue(nav.contains("title = \"Packages\", target = \"/gui/PackageTracking\""));
  }

  @Test
  void theTrackingPageShowsTheHintWithoutARunAndTheTableWithOne() throws IOException {
    String page = read("PackageTracking.gui");
    assertTrue(page.contains("@guard(isRunActive())"));
    assertTrue(page.contains("No run active."));
    assertTrue(page.contains("@iterate(SimPackage p : getRows())"));
    assertTrue(page.contains("headerId@GemText(value = \"ID\")"));
    assertTrue(page.contains("headerProgress@GemText(value = \"Progress\")"));
    assertFalse(page.contains("@GemTable("), "a GemTable cannot take rows after it was drawn");
  }

  @Test
  void theMonitoringPageHandsThePackagesToTheSchematic() throws IOException {
    String page = read("Monitoring.gui");
    assertTrue(page.contains("List<SimPackage> simPackages"));
    assertTrue(page.contains("simPackages = getSchematicPackages()"));
  }

  @Test
  void theSchematicDrawsMarkersInEveryMachineBoxAndALegend() throws IOException {
    String schematic = read("LineSchematic.gui");
    for (String machine : new String[] {"SortingLine01", "VacuumGripper02", "ConveyorBelt01",
        "VacuumGripper01", "MultiProcessing01", "HighBay01"}) {
      assertTrue(schematic.contains("get" + machine + "Label()"), machine + " label");
      assertTrue(schematic.contains("get" + machine + "Colour()"), machine + " colour");
    }
    assertTrue(schematic.contains("@iterate(String line : getLegendLines())"));
    String box = read("MachineBox.gui");
    int markers = box.split("@PackageMarker\\(", -1).length - 1;
    assertTrue(markers == 3, "one marker in each of the three state variants, found " + markers);
  }
}
