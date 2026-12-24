package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotSame;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertSame;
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

/** The text and ordering helpers of the package display. */
class PackageRulesTest extends FtdtMockTestSetup {

  PackageRulesTest() {
    super(ClientSetup.of(1));
  }

  private static SimPackage make(long id, Colour colour, String machine, int progress,
      boolean completed) {
    return FtdtManager.simPackageBuilder().packageId(id).colour(colour).machineName(machine)
        .progressPercent(progress).completed(completed).build().get();
  }

  private List<SimPackage> packagesInOrder(SimPackage... made) {
    return new ArrayList<SimPackage>(Arrays.asList(made));
  }

  @Test
  void textsOfColoursAndProgress() {
    assertEquals("RED", PackageRules.colourText(Colour.RED));
    assertEquals("BLUE", PackageRules.colourText(Colour.BLUE));
    assertEquals("WHITE", PackageRules.colourText(Colour.WHITE));
    assertEquals("NONE", PackageRules.colourText(Colour.NONE));
    assertEquals("NONE", PackageRules.colourText(null));
    assertEquals("67 %", PackageRules.progressText(67));
    assertEquals("0 %", PackageRules.progressText(0));
    assertEquals("100 %", PackageRules.progressText(100));
  }

  @Test
  void statisticsTexts() {
    assertEquals("173.3 s", PackageRules.leadTimeText(173.28));
    assertEquals("0.0 s", PackageRules.leadTimeText(0));
    assertEquals("0.0 s", PackageRules.leadTimeText(-4));
    assertEquals("36.0 packages/h", PackageRules.throughputText(36));
    assertEquals("12.5 packages/h", PackageRules.throughputText(12.46));
  }

  @Test
  void newestFirstSortsByIdDescendingIntoAFreshList() {
    getBackend().activate();
    SimPackage a = make(3, Colour.RED, "SortingLine01", 0, false);
    SimPackage b = make(11, Colour.BLUE, "VacuumGripper02", 17, false);
    SimPackage c = make(7, Colour.WHITE, "ConveyorBelt01", 33, false);
    getClients(0).activate();
    List<SimPackage> input = packagesInOrder(a, b, c);
    List<SimPackage> sorted = PackageRules.newestFirst(input);
    assertEquals(3, sorted.size());
    assertEquals(11L, sorted.get(0).getPackageId());
    assertEquals(7L, sorted.get(1).getPackageId());
    assertEquals(3L, sorted.get(2).getPackageId());
    assertNotSame(input, sorted);
    assertEquals(3L, input.get(0).getPackageId(), "the input is not changed");
    assertEquals(0, PackageRules.newestFirst(null).size());
    assertEquals(0, PackageRules.newestFirst(new ArrayList<SimPackage>()).size());
  }

  @Test
  void aHundredPackagesAreSortedCorrectly() {
    getBackend().activate();
    List<SimPackage> made = new ArrayList<SimPackage>();
    for (long id = 0; id < 100; id++) {
      made.add(make((id * 37) % 100, Colour.RED, "SortingLine01", 0, false)); // a permutation
    }
    getClients(0).activate();
    List<SimPackage> sorted = PackageRules.newestFirst(made);
    for (int i = 0; i < 100; i++) {
      assertEquals(99L - i, sorted.get(i).getPackageId());
    }
  }

  @Test
  void aMachineHoldsAtMostOnePackageInTheLineAndCompletedOnesAreNotThere() {
    getBackend().activate();
    SimPackage inVg02 = make(5, Colour.RED, "VacuumGripper02", 17, false);
    SimPackage done = make(4, Colour.BLUE, "HighBay01", 100, true);
    SimPackage inHb = make(6, Colour.WHITE, "HighBay01", 83, false);
    getClients(0).activate();
    List<SimPackage> all = packagesInOrder(done, inVg02, inHb);
    assertSame(inVg02, PackageRules.inMachine(all, "VacuumGripper02"));
    assertSame(inHb, PackageRules.inMachine(all, "HighBay01"), "the completed one is not in the line");
    assertNull(PackageRules.inMachine(all, "SortingLine01"));
    assertNull(PackageRules.inMachine(null, "SortingLine01"));
  }

  @Test
  void legendLinesFollowTheProcessOrderAndNameIdColourAndMachine() {
    getBackend().activate();
    SimPackage a = make(12, Colour.RED, "VacuumGripper02", 17, false);
    SimPackage b = make(9, Colour.WHITE, "MultiProcessing01", 67, false);
    SimPackage c = make(13, Colour.BLUE, "SortingLine01", 0, false);
    SimPackage done = make(2, Colour.RED, "HighBay01", 100, true);
    getClients(0).activate();
    List<String> lines = PackageRules.legendLines(packagesInOrder(b, a, done, c));
    assertEquals(Arrays.asList(
        "Package 13 (BLUE) in SortingLine01",
        "Package 12 (RED) in VacuumGripper02",
        "Package 9 (WHITE) in MultiProcessing01"), lines);
    assertTrue(PackageRules.legendLines(null).isEmpty());
    assertTrue(PackageRules.legendLines(new ArrayList<SimPackage>()).isEmpty());
  }

  @Test
  void theMarkerLabelIsTheIdWithAHash() {
    getBackend().activate();
    SimPackage p = make(12, Colour.RED, "VacuumGripper02", 17, false);
    getClients(0).activate();
    assertEquals("#12", PackageRules.markerLabel(p));
  }
}
