package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.Colour;
import ftdt.FtdtManager;
import ftdt.SimPackage;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/** Package markers in the machine boxes and the legend of the schematic (SRS MON-2). */
class LineSchematicPackagesTest extends FtdtMockTestSetup {

  LineSchematicPackagesTest() {
    super(ClientSetup.of(1));
  }

  private SimPackage make(long id, Colour colour, String machine, int progress,
      boolean completed) {
    getBackend().activate();
    SimPackage p = FtdtManager.simPackageBuilder().packageId(id).colour(colour)
        .machineName(machine).progressPercent(progress).completed(completed).build().get();
    getClients(0).activate();
    return p;
  }

  private LineSchematic schematic(List<SimPackage> packages) {
    getClients(0).activate();
    LineSchematic s = new LineSchematic();
    s.setSimPackages(packages);
    return s;
  }

  // ----------------------------------------------------------------- the schematic

  @Test
  void aHeldPackageGetsAMarkerInItsMachineAndALegendEntry() {
    SimPackage p = make(12, Colour.RED, "VacuumGripper02", 17, false);
    LineSchematic s = schematic(new ArrayList<SimPackage>(Arrays.asList(p)));
    assertEquals("#12", s.getVacuumGripper02Label());
    assertEquals("RED", s.getVacuumGripper02Colour());
    assertEquals("", s.getSortingLine01Label());
    assertEquals("", s.getConveyorBelt01Label());
    assertEquals("", s.getVacuumGripper01Label());
    assertEquals("", s.getMultiProcessing01Label());
    assertEquals("", s.getHighBay01Label());
    assertEquals(Arrays.asList("Package 12 (RED) in VacuumGripper02"), s.getLegendLines());
    assertTrue(s.hasLegend());
  }

  @Test
  void everyMachineHasItsOwnMarker() {
    List<SimPackage> all = new ArrayList<SimPackage>();
    all.add(make(1, Colour.RED, "SortingLine01", 0, false));
    all.add(make(2, Colour.BLUE, "VacuumGripper02", 17, false));
    all.add(make(3, Colour.WHITE, "ConveyorBelt01", 33, false));
    all.add(make(4, Colour.RED, "VacuumGripper01", 50, false));
    all.add(make(5, Colour.BLUE, "MultiProcessing01", 67, false));
    all.add(make(6, Colour.WHITE, "HighBay01", 83, false));
    LineSchematic s = schematic(all);
    assertEquals("#1", s.getSortingLine01Label());
    assertEquals("BLUE", s.getVacuumGripper02Colour());
    assertEquals("#3", s.getConveyorBelt01Label());
    assertEquals("RED", s.getVacuumGripper01Colour());
    assertEquals("#5", s.getMultiProcessing01Label());
    assertEquals("WHITE", s.getHighBay01Colour());
    assertEquals(6, s.getLegendLines().size());
    assertEquals("Package 1 (RED) in SortingLine01", s.getLegendLines().get(0));
    assertEquals("Package 6 (WHITE) in HighBay01", s.getLegendLines().get(5));
  }

  @Test
  void noPackagesMeansNoMarkersAndNoLegend() {
    LineSchematic s = schematic(new ArrayList<SimPackage>());
    assertEquals("", s.getSortingLine01Label());
    assertEquals("", s.getHighBay01Colour());
    assertTrue(s.getLegendLines().isEmpty());
    assertFalse(s.hasLegend());
  }

  @Test
  void aCompletedPackageIsNotShownInTheLine() {
    SimPackage done = make(4, Colour.BLUE, "HighBay01", 100, true);
    LineSchematic s = schematic(new ArrayList<SimPackage>(Arrays.asList(done)));
    assertEquals("", s.getHighBay01Label());
    assertFalse(s.hasLegend());
  }

  @Test
  void theLegendDoesNotShareItsListBetweenCalls() {
    SimPackage p = make(12, Colour.RED, "VacuumGripper02", 17, false);
    LineSchematic s = schematic(new ArrayList<SimPackage>(Arrays.asList(p)));
    assertTrue(s.getLegendLines() != s.getLegendLines());
  }

  @Test
  void aSchematicWithoutAListShowsNothing() {
    getClients(0).activate();
    LineSchematic s = new LineSchematic(); // list not set
    assertEquals("", s.getSortingLine01Label());
    assertFalse(s.hasLegend());
  }

  // ----------------------------------------------------------------- the pieces

  @Test
  void aMachineBoxShowsAMarkerOnlyWithALabel() {
    getClients(0).activate();
    MachineBox box = new MachineBox();
    assertFalse(box.hasPackage(), "no label yet");
    box.setPackageLabel("");
    assertFalse(box.hasPackage());
    box.setPackageLabel("#3");
    assertTrue(box.hasPackage());
  }

  @Test
  void theMarkerDrawsExactlyOneVariant() {
    getClients(0).activate();
    PackageMarker m = new PackageMarker();
    String[] names = {"RED", "BLUE", "WHITE", "", "NONE", "purple"};
    for (String n : names) {
      m.setColourName(n);
      int variants = (m.isRed() ? 1 : 0) + (m.isBlue() ? 1 : 0) + (m.isWhite() ? 1 : 0);
      assertEquals(1, variants, "colour name '" + n + "'");
    }
    m.setColourName("RED");
    assertTrue(m.isRed());
    m.setColourName("BLUE");
    assertTrue(m.isBlue());
    m.setColourName("WHITE");
    assertTrue(m.isWhite());
    m.setColourName("anything else");
    assertTrue(m.isWhite(), "unknown colours draw the white variant");
  }
}
