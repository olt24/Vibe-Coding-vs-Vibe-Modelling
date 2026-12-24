package ftdt.sim;

import ftdt.Colour;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;

import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertThrows;

/** The seed setting of SIM-11. */
class SharedRandomTest {

  private final String previous = System.getProperty(SharedRandom.SEED_SETTING);

  @AfterEach
  void restore() {
    if (previous == null) {
      System.clearProperty(SharedRandom.SEED_SETTING);
    } else {
      System.setProperty(SharedRandom.SEED_SETTING, previous);
    }
  }

  private static List<Colour> coloursOfARun() {
    SimulationEngine engine =
        new SimulationEngine(3_600_000, 1.5, Collections.nCopies(6, 1.0), SharedRandom.configured());
    engine.advanceTo(3_600_000);
    return engine.packages().stream().map(Package::colour).collect(Collectors.toList());
  }

  @Test
  void aFixedSeedRepeatsTheColours() {
    System.setProperty(SharedRandom.SEED_SETTING, "4711");
    List<Colour> first = coloursOfARun();

    assertEquals(first, coloursOfARun());

    System.setProperty(SharedRandom.SEED_SETTING, " 4712 ");
    assertNotEquals(first, coloursOfARun());
  }

  @Test
  void aSeedThatIsNoNumberIsReported() {
    System.setProperty(SharedRandom.SEED_SETTING, "tomorrow");

    assertThrows(IllegalStateException.class, SharedRandom::configured);
  }

  @Test
  void anEmptySettingMeansARandomSeed() {
    System.setProperty(SharedRandom.SEED_SETTING, "");

    SharedRandom.configured().nextInt(3);
  }

  @Test
  void theApplicationHasOneGenerator() {
    System.clearProperty(SharedRandom.SEED_SETTING);

    assertSame(SharedRandom.shared(), SharedRandom.shared());
  }
}
