/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import dtps.DtpsManager;
import dtps.SimConfig;
import dtps.SimPackageOrder;
import dtps.Simulation;
import dtps.SimulationState;
import dtps.test_infrastructure.DtpsMockTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Iterator;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** Export and import of a run's configuration (SRS SIM-8, SIM-9, AC-12; I-22, I-23). */
class SimulationConfigFileTest extends DtpsMockTestSetup {

  private static final ObjectMapper MAPPER = new ObjectMapper();

  SimulationConfigFileTest() {
    super(ClientSetup.of(0));
  }

  /** A run as the backend keeps it: chances 0 to 1, the recovery time in ms, the seed that was used. */
  private static Simulation run(String name, boolean full, String keys, int speed, double error, double nonRecoverable,
                                int retries, long recoveryMs, int red, int blue, SimPackageOrder order, int seed,
                                boolean verbose) {
    SimConfig config = DtpsManager.simConfigBuilder().speedModifier(speed).errorChance(error)
        .nonRecoverableErrorChance(nonRecoverable).maxRetriesPerPackage(retries).errorRecoveryTimeMs(recoveryMs)
        .randomSeed(seed).redPackagesCount(red).bluePackagesCount(blue).packageOrder(order).verboseLog(verbose)
        .processName("").build().orElseThrow();
    return DtpsManager.simulationBuilder().simulationId("1").name(name).state(SimulationState.FINISHED)
        .failureReason("").fullSimulation(full).machineKeys(keys).startTime("2026-12-01T10:00:00.000").duration(1)
        .totalConsumption(0).avgConsumption(0).countMachines(0).config(config).build().orElseThrow();
  }

  /** The AC-6 run: partial sortingLine and highBay, 2 red and 3 blue, COLOR_SORTED, speed 10, seed drawn. */
  private static Simulation ac6() {
    return run("AC6 run", false, "sortingLine,highBay", 10, 0.0, 0.0, 2, 10_000L, 2, 3, SimPackageOrder.COLOR_SORTED,
        1234567, false);
  }

  private static String[] flat(String json) {
    return TestJson.flatten(json);
  }

  private static ImportedConfig read(String json) {
    return SimulationConfigFile.read(flat(json));
  }

  private static JsonNode parse(String text) throws Exception {
    return MAPPER.readTree(text);
  }

  // ---- export

  @Test
  void theExportHoldsExactlyTheThirteenKeysInTheOrderOfTable33() throws Exception {
    JsonNode file = parse(SimulationConfigFile.exportText(ac6()));

    List<String> keys = new ArrayList<>();
    Iterator<String> names = file.fieldNames();
    while (names.hasNext()) {
      keys.add(names.next());
    }
    assertEquals(Arrays.asList("simulationName", "simulationSpeed", "allMachines", "machineKeys",
        "errorChancePercent", "nonRecoverableErrorChancePercent", "maxRetriesPerPackage", "errorRecoveryTimeSec",
        "redPackagesCount", "bluePackagesCount", "packageOrder", "randomSeed", "verboseLog"), keys);
    assertEquals(Arrays.asList(SimulationConfigFile.KEYS), keys);
  }

  @Test
  void ac12TheExportOfTheAc6Run() throws Exception {
    JsonNode file = parse(SimulationConfigFile.exportText(ac6()));

    assertEquals("AC6 run", file.get("simulationName").asText());
    assertEquals(10, file.get("simulationSpeed").asInt());
    assertTrue(file.get("allMachines").isBoolean());
    assertFalse(file.get("allMachines").asBoolean());
    assertEquals("sortingLine,highBay", file.get("machineKeys").asText());
    assertEquals(0, file.get("errorChancePercent").asInt());
    assertEquals(0, file.get("nonRecoverableErrorChancePercent").asInt());
    assertEquals(2, file.get("maxRetriesPerPackage").asInt());
    assertEquals(10, file.get("errorRecoveryTimeSec").asInt());
    assertEquals(2, file.get("redPackagesCount").asInt());
    assertEquals(3, file.get("bluePackagesCount").asInt());
    assertEquals("COLOR_SORTED", file.get("packageOrder").asText());
    assertEquals(1234567, file.get("randomSeed").asInt(), "the seed the run used, not 0");
    assertFalse(file.get("verboseLog").asBoolean());
  }

  @Test
  void chancesArePercentagesAndTheRecoveryTimeIsInSeconds() throws Exception {
    JsonNode file = parse(SimulationConfigFile.exportText(
        run("x", true, "", 1, 0.3, 0.1, 3, 5_000L, 1, 1, SimPackageOrder.RANDOM, 9, true)));

    assertEquals(30, file.get("errorChancePercent").asInt());
    assertEquals(10, file.get("nonRecoverableErrorChancePercent").asInt());
    assertEquals(5, file.get("errorRecoveryTimeSec").asInt());
    assertTrue(file.get("allMachines").asBoolean());
    assertEquals("", file.get("machineKeys").asText(), "empty for a full run");
    assertEquals("RANDOM", file.get("packageOrder").asText());
    assertTrue(file.get("verboseLog").asBoolean());
  }

  @Test
  void everyPercentageComesBackAsEntered() throws Exception {
    for (int percent = 0; percent <= 100; percent++) {
      JsonNode file = parse(SimulationConfigFile.exportText(
          run("x", true, "", 1, percent / 100.0, percent / 100.0, 2, 1_000L, 1, 1, SimPackageOrder.RANDOM, 1,
              false)));
      assertEquals(percent, file.get("errorChancePercent").asInt());
      assertEquals(percent, file.get("nonRecoverableErrorChancePercent").asInt());
    }
  }

  @Test
  void theFileNameReplacesForbiddenCharactersButTheNameStaysInTheFile() throws Exception {
    Simulation run = run("a/b: c", true, "", 1, 0, 0, 2, 0, 1, 1, SimPackageOrder.RANDOM, 1, false);

    assertEquals("a_b_ c.json", SimulationConfigFile.fileName(run));
    assertEquals("a/b: c", parse(SimulationConfigFile.exportText(run)).get("simulationName").asText());
    assertEquals("________.json", SimulationConfigFile.fileName(
        run("\\/:*?\"<>|".substring(0, 8), true, "", 1, 0, 0, 2, 0, 1, 1, SimPackageOrder.RANDOM, 1, false)));
    assertEquals("Simulation 1.json", SimulationConfigFile.fileName(
        run("Simulation 1", true, "", 1, 0, 0, 2, 0, 1, 1, SimPackageOrder.RANDOM, 1, false)));
  }

  @Test
  void anyNameIsEscapedSoThatTheFileIsValidJson() throws Exception {
    String name = "say \"hi\" \\ back\tand\nforth \u0001 end";
    JsonNode file = parse(SimulationConfigFile.exportText(
        run(name, true, "", 1, 0, 0, 2, 0, 1, 1, SimPackageOrder.RANDOM, 1, false)));

    assertEquals("say \"hi\" \\ back\tand\nforth   end", file.get("simulationName").asText(),
        "a control character other than tab and line breaks becomes a space");
  }

  @Test
  void aRunWithoutItsConfigurationExportsNothing() {
    assertEquals("", SimulationConfigFile.exportText(null));
  }

  // ---- import

  @Test
  void aCompleteFileIsReadAsItIs() {
    ImportedConfig config = read("{\"simulationName\":\"Night\",\"simulationSpeed\":100,\"allMachines\":false,"
        + "\"machineKeys\":\"highBay,sortingLine\",\"errorChancePercent\":30,\"nonRecoverableErrorChancePercent\":10,"
        + "\"maxRetriesPerPackage\":3,\"errorRecoveryTimeSec\":5,\"redPackagesCount\":2,\"bluePackagesCount\":3,"
        + "\"packageOrder\":\"RANDOM\",\"randomSeed\":42,\"verboseLog\":true}");

    assertEquals(List.of(), config.messages);
    assertEquals("Night", config.simulationName);
    assertEquals(100, config.simulationSpeed);
    assertFalse(config.allMachines);
    assertEquals("sortingLine,highBay", config.machineKeys, "in line order");
    assertEquals(30, config.errorChancePercent);
    assertEquals(10, config.nonRecoverableErrorChancePercent);
    assertEquals(3, config.maxRetriesPerPackage);
    assertEquals(5, config.errorRecoveryTimeSec);
    assertEquals(2, config.redPackagesCount);
    assertEquals(3, config.bluePackagesCount);
    assertEquals("RANDOM", config.packageOrder);
    assertEquals(42, config.randomSeed);
    assertTrue(config.verboseLog);
  }

  @Test
  void everyMissingKeyTakesItsDefault() {
    ImportedConfig config = read("{\"simulationName\":\"n\",\"simulationSpeed\":100,\"allMachines\":true}");

    assertEquals(List.of(), config.messages);
    assertEquals("", config.machineKeys);
    assertEquals(0, config.errorChancePercent);
    assertEquals(0, config.nonRecoverableErrorChancePercent);
    assertEquals(2, config.maxRetriesPerPackage);
    assertEquals(0, config.errorRecoveryTimeSec, "a missing recovery time is 0");
    assertEquals(1, config.redPackagesCount);
    assertEquals(1, config.bluePackagesCount);
    assertEquals("COLOR_SORTED", config.packageOrder);
    assertEquals(0, config.randomSeed);
    assertFalse(config.verboseLog);
  }

  @Test
  void aNullValueCountsAsMissing() {
    ImportedConfig config = read("{\"simulationName\":\"n\",\"simulationSpeed\":5,\"allMachines\":true,"
        + "\"maxRetriesPerPackage\":null,\"redPackagesCount\":null,\"packageOrder\":null,\"machineKeys\":null}");

    assertEquals(List.of(), config.messages);
    assertEquals(2, config.maxRetriesPerPackage);
    assertEquals(1, config.redPackagesCount);
    assertEquals("COLOR_SORTED", config.packageOrder);
  }

  @Test
  void aMissingNameOrSpeedIsRefused() {
    assertTrue(read("{\"simulationSpeed\":10,\"allMachines\":true}").messages.get(0).contains("name is blank"));
    ImportedConfig noSpeed = read("{\"simulationName\":\"n\",\"allMachines\":true}");
    assertEquals(1, noSpeed.messages.size());
    assertTrue(noSpeed.messages.get(0).contains("simulationSpeed"), noSpeed.messages.get(0));
  }

  @Test
  void extraKeysAreIgnored() {
    ImportedConfig config = read("{\"simulationName\":\"n\",\"simulationSpeed\":5,\"allMachines\":true,"
        + "\"colour\":\"blue\",\"nested\":{\"a\":1},\"list\":[1,2]}");
    assertEquals(List.of(), config.messages);
  }

  @Test
  void aSpeedOutsideThePresetsIsAccepted() {
    ImportedConfig config = read("{\"simulationName\":\"n\",\"simulationSpeed\":3,\"allMachines\":true}");
    assertEquals(List.of(), config.messages);
    assertEquals(3, config.simulationSpeed);
  }

  @Test
  void aTextThatIsNotAJsonObjectIsRefused() {
    for (String text : new String[] {"not json at all", "", "[1, 2]", "\"text\"", "42", "null", "{\"a\":"}) {
      ImportedConfig config = read(text);
      assertEquals(List.of("The file is not a JSON object."), config.messages, text);
    }
    assertEquals(List.of("The file is not a JSON object."), SimulationConfigFile.read(null).messages);
  }

  @Test
  void everyOtherRefusalNamesItsProblem() {
    String base = "\"simulationName\":\"n\",\"simulationSpeed\":10,\"allMachines\":true";
    String[][] cases = {
        {"\"simulationName\":\"  \",\"simulationSpeed\":10,\"allMachines\":true", "name is blank"},
        {"\"simulationName\":7,\"simulationSpeed\":10,\"allMachines\":true", "simulationName"},
        {"\"simulationName\":\"n\",\"simulationSpeed\":0,\"allMachines\":true", "simulationSpeed"},
        {"\"simulationName\":\"n\",\"simulationSpeed\":-5,\"allMachines\":true", "simulationSpeed"},
        {"\"simulationName\":\"n\",\"simulationSpeed\":1.5,\"allMachines\":true", "simulationSpeed"},
        {"\"simulationName\":\"n\",\"simulationSpeed\":\"10\",\"allMachines\":true", "simulationSpeed"},
        {base + ",\"errorChancePercent\":120", "above 100 %"},
        {base + ",\"nonRecoverableErrorChancePercent\":101", "nonRecoverableErrorChancePercent is above 100 %"},
        {base + ",\"errorChancePercent\":\"ten\"", "errorChancePercent"},
        {base + ",\"errorChancePercent\":-1", "errorChancePercent"},
        {base + ",\"errorChancePercent\":12.5", "errorChancePercent"},
        {base + ",\"maxRetriesPerPackage\":-1", "maxRetriesPerPackage"},
        {base + ",\"errorRecoveryTimeSec\":\"1\"", "errorRecoveryTimeSec"},
        {base + ",\"redPackagesCount\":0,\"bluePackagesCount\":0", "No workpiece"},
        {base + ",\"redPackagesCount\":-3", "redPackagesCount"},
        {base + ",\"packageOrder\":\"SIDEWAYS\"", "packageOrder"},
        {base + ",\"packageOrder\":5", "packageOrder"},
        {base + ",\"randomSeed\":2147483648", "randomSeed"},
        {base + ",\"verboseLog\":\"yes\"", "verboseLog"},
        {"\"simulationName\":\"n\",\"simulationSpeed\":10,\"allMachines\":\"yes\"", "allMachines"},
        {"\"simulationName\":\"n\",\"simulationSpeed\":10", "at least one machine"},
        {"\"simulationName\":\"n\",\"simulationSpeed\":10,\"allMachines\":false,\"machineKeys\":\"\"",
            "at least one machine"},
        {"\"simulationName\":\"n\",\"simulationSpeed\":10,\"allMachines\":false,\"machineKeys\":\"nowhere\"",
            "Unknown machine key 'nowhere'"},
        {"\"simulationName\":\"n\",\"simulationSpeed\":10,\"allMachines\":false,\"machineKeys\":\"highBay,nowhere\"",
            "nowhere"},
        {"\"simulationName\":\"n\",\"simulationSpeed\":10,\"allMachines\":false,\"machineKeys\":5", "machineKeys"},
    };
    for (String[] c : cases) {
      ImportedConfig config = read("{" + c[0] + "}");
      assertFalse(config.isValid(), c[0]);
      assertTrue(config.messages.get(0).contains(c[1]), c[0] + " -> " + config.messages);
    }
  }

  @Test
  void severalProblemsAreAllNamed() {
    ImportedConfig config = read("{\"simulationName\":\"\",\"simulationSpeed\":0,\"errorChancePercent\":120}");
    assertEquals(4, config.messages.size(), "" + config.messages);
  }

  @Test
  void aFullRunIgnoresItsMachineKeys() {
    ImportedConfig config = read("{\"simulationName\":\"n\",\"simulationSpeed\":10,\"allMachines\":true,"
        + "\"machineKeys\":\"highBay\"}");
    assertEquals(List.of(), config.messages);
    assertEquals("", config.machineKeys);
  }

  @Test
  void theMachineKeysOfAPartialRunAreInLineOrderEachOnce() {
    ImportedConfig config = read("{\"simulationName\":\"n\",\"simulationSpeed\":10,\"allMachines\":false,"
        + "\"machineKeys\":\" highBay , vacuumGripper-2,highBay,sortingLine \"}");
    assertEquals(List.of(), config.messages);
    assertEquals("sortingLine,vacuumGripper-2,highBay", config.machineKeys);
  }

  // ---- round trips

  @Test
  void anExportReadBackGivesTheSameConfigurationForAPartialRun() {
    Simulation run = ac6();
    ImportedConfig config = read(SimulationConfigFile.exportText(run));

    assertEquals(List.of(), config.messages);
    assertEquals(run.getName(), config.simulationName);
    assertEquals(run.getConfig().getSpeedModifier(), config.simulationSpeed);
    assertEquals(run.isFullSimulation(), config.allMachines);
    assertEquals(run.getMachineKeys(), config.machineKeys);
    assertEquals(0, config.errorChancePercent);
    assertEquals(2, config.maxRetriesPerPackage);
    assertEquals(10, config.errorRecoveryTimeSec);
    assertEquals(2, config.redPackagesCount);
    assertEquals(3, config.bluePackagesCount);
    assertEquals("COLOR_SORTED", config.packageOrder);
    assertEquals(1234567, config.randomSeed);
    assertFalse(config.verboseLog);
  }

  @Test
  void anExportReadBackGivesTheSameConfigurationForAFullRunWithErrorsAndAnAwkwardName() {
    Simulation run = run("say \"hi\" \\ \\n", true, "", 5000, 0.3, 0.1, 5, 7_000L, 12, 0, SimPackageOrder.RANDOM,
        2147483647, true);
    ImportedConfig config = read(SimulationConfigFile.exportText(run));

    assertEquals(List.of(), config.messages);
    assertEquals("say \"hi\" \\ \\n", config.simulationName);
    assertEquals(5000, config.simulationSpeed);
    assertTrue(config.allMachines);
    assertEquals("", config.machineKeys);
    assertEquals(30, config.errorChancePercent);
    assertEquals(10, config.nonRecoverableErrorChancePercent);
    assertEquals(5, config.maxRetriesPerPackage);
    assertEquals(7, config.errorRecoveryTimeSec);
    assertEquals(12, config.redPackagesCount);
    assertEquals(0, config.bluePackagesCount);
    assertEquals("RANDOM", config.packageOrder);
    assertEquals(2147483647, config.randomSeed);
    assertTrue(config.verboseLog);
  }

  @Test
  void theBrowserCallIsAPlaceholderOnTheJvm() {
    assertNull(JsonFlat.flatten("{}"));
  }
}
