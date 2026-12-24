/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;

import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class ConfigFileTest {

  private final ConfigReader reader = new JvmConfigReader();

  private static String exported(String name) {
    return ConfigFile.json(name, 10, false, "sortingLine,highBay", 0.07, 1.0, 2, 10_000, 2, 3, "COLOR_SORTED",
        12345, false);
  }

  @Test
  void exportsExactlyTheKeysOfTable33WithTheirValues() throws Exception {
    JsonNode file = new ObjectMapper().readTree(exported("AC-6"));
    List<String> keys = new ArrayList<>();
    file.fieldNames().forEachRemaining(keys::add);
    assertEquals(List.of("simulationName", "simulationSpeed", "allMachines", "machineKeys", "errorChancePercent",
        "nonRecoverableErrorChancePercent", "maxRetriesPerPackage", "errorRecoveryTimeSec", "redPackagesCount",
        "bluePackagesCount", "packageOrder", "randomSeed", "verboseLog"), keys);
    assertEquals("AC-6", file.get("simulationName").textValue());
    assertEquals(10, file.get("simulationSpeed").intValue());
    assertFalse(file.get("allMachines").booleanValue());
    assertEquals("sortingLine,highBay", file.get("machineKeys").textValue());
    assertEquals(7, file.get("errorChancePercent").intValue());
    assertEquals(100, file.get("nonRecoverableErrorChancePercent").intValue());
    assertEquals(2, file.get("maxRetriesPerPackage").intValue());
    assertEquals(10, file.get("errorRecoveryTimeSec").intValue());
    assertEquals(2, file.get("redPackagesCount").intValue());
    assertEquals(3, file.get("bluePackagesCount").intValue());
    assertEquals("COLOR_SORTED", file.get("packageOrder").textValue());
    assertEquals(12345, file.get("randomSeed").intValue());
    assertTrue(file.get("verboseLog").isBoolean() && !file.get("verboseLog").booleanValue());
  }

  @Test
  void escapesAnyNameAndNamesTheFileSafely() throws Exception {
    String name = "a/b: \"c\"? \\ * < > | tab\there\nline ü \u0001";
    assertEquals(name, new ObjectMapper().readTree(exported(name)).get("simulationName").textValue());
    assertEquals(name, reader.read(exported(name)).simulationName);
    assertEquals("a_b_ _c__.json", ConfigFile.fileName("a/b: \"c\"?"));
    assertEquals("_ _ _ _ _.json", ConfigFile.fileName("\\ * < > |"));
    assertEquals("Simulation 1.json", ConfigFile.fileName("Simulation 1"));
  }

  @Test
  void aMissingKeyOrNullTakesItsDefault() {
    for (String file : List.of("{\"simulationName\":\"n\",\"simulationSpeed\":7,\"allMachines\":true}",
        "{\"simulationName\":\"n\",\"simulationSpeed\":7,\"allMachines\":true,\"machineKeys\":null,"
            + "\"maxRetriesPerPackage\":null,\"redPackagesCount\":null,\"packageOrder\":null,\"extra\":[1]}")) {
      ImportedConfig config = reader.read(file);
      assertEquals("", config.problem);
      assertEquals("n", config.simulationName);
      assertEquals(7, config.simulationSpeed, "any speed of 1 or more");
      assertTrue(config.allMachines);
      assertEquals("", config.machineKeys);
      assertEquals(0, config.errorChancePercent);
      assertEquals(0, config.nonRecoverableErrorChancePercent);
      assertEquals(2, config.maxRetriesPerPackage);
      assertEquals(0, config.errorRecoveryTimeSec);
      assertEquals(1, config.redPackagesCount);
      assertEquals(1, config.bluePackagesCount);
      assertEquals("COLOR_SORTED", config.packageOrder);
      assertEquals(0, config.randomSeed);
      assertFalse(config.verboseLog);
    }
    ImportedConfig partial = reader.read(
        "{\"simulationName\":\"p\",\"simulationSpeed\":1.0,\"machineKeys\":\" highBay , sortingLine\"}");
    assertEquals("", partial.problem);
    assertFalse(partial.allMachines, "allMachines is missing");
    assertEquals("highBay,sortingLine", partial.machineKeys);
  }

  private String problem(String members) {
    return reader.read("{\"simulationName\":\"n\",\"simulationSpeed\":1,\"allMachines\":true" + members + "}")
        .problem;
  }

  @Test
  void whatIsNotAJsonObjectStartsNothing() {
    for (String text : List.of("hello", "", "[1,2]", "5", "null", "\"text\"", "{\"a\":1} trailing", "{'a':1}")) {
      assertEquals("The file does not hold a JSON object.", reader.read(text).problem, text);
    }
  }

  @Test
  void everyRejectionNamesWhatIsWrong() {
    assertEquals("", problem(""));
    assertTrue(reader.read("{}").problem.startsWith("simulationName is missing"), reader.read("{}").problem);
    assertTrue(reader.read("{\"simulationName\":\"  \",\"simulationSpeed\":1}").problem.contains("simulationName"));
    assertEquals("simulationSpeed must be 1 or more.",
        reader.read("{\"simulationName\":\"n\",\"allMachines\":true}").problem);
    assertEquals("simulationSpeed must be 1 or more.",
        reader.read("{\"simulationName\":\"n\",\"simulationSpeed\":0,\"allMachines\":true}").problem);
    assertTrue(problem(",\"simulationName\":5").contains("simulationName must be a text"));
    assertTrue(problem(",\"simulationSpeed\":\"10\"").contains("simulationSpeed must be a whole number"));
    assertTrue(problem(",\"simulationSpeed\":1.5").contains("simulationSpeed must be a whole number"));
    assertTrue(problem(",\"allMachines\":\"true\"").contains("allMachines must be true or false"));
    assertTrue(problem(",\"verboseLog\":0").contains("verboseLog must be true or false"));
    assertTrue(problem(",\"machineKeys\":[\"highBay\"]").contains("machineKeys must be a text"));
    assertTrue(problem(",\"errorChancePercent\":101").contains("errorChancePercent must not be above 100"));
    assertTrue(problem(",\"nonRecoverableErrorChancePercent\":200").contains("must not be above 100"));
    assertTrue(problem(",\"errorChancePercent\":-1").contains("errorChancePercent must be a whole number"));
    assertTrue(problem(",\"maxRetriesPerPackage\":-1").contains("maxRetriesPerPackage"));
    assertTrue(problem(",\"errorRecoveryTimeSec\":{}").contains("errorRecoveryTimeSec"));
    assertTrue(problem(",\"redPackagesCount\":0,\"bluePackagesCount\":0").contains("no workpiece"));
    assertTrue(problem(",\"redPackagesCount\":2147483647").contains("too many workpieces"));
    assertTrue(problem(",\"packageOrder\":\"SHUFFLED\"").contains("packageOrder must be"));
    assertTrue(problem(",\"randomSeed\":2147483648").contains("randomSeed"));
    assertTrue(problem(",\"randomSeed\":1e30").contains("randomSeed"));
    assertTrue(problem(",\"machineKeys\":\"oven\"").contains("unknown machine 'oven'"));
    assertTrue(problem(",\"allMachines\":false").contains("partial run needs at least one machine"));
    assertTrue(problem(",\"allMachines\":false,\"machineKeys\":\"highBay,\"").length() == 0,
        "a trailing comma names no further machine");
    assertTrue(problem(",\"allMachines\":false,\"machineKeys\":\"highBay,,sortingLine\"").contains("unknown machine"));
  }
}
