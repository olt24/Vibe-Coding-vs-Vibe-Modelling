package gui;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import dtps.DtpsConstants;
import gui.logic.DtpsUiConstants;
import gui.logic.RunConfigFile;
import gui.logic.RunForm;
import org.junit.jupiter.api.Test;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class RunConfigFileTest {

  private static final List<String> KEYS = List.of("simulationName", "simulationSpeed", "allMachines", "machineKeys",
      "errorChancePercent", "nonRecoverableErrorChancePercent", "maxRetriesPerPackage", "errorRecoveryTimeSec",
      "redPackagesCount", "bluePackagesCount", "packageOrder", "randomSeed", "verboseLog");

  private static RunConfigFile.Content read(String text) {
    return new JvmRunConfigFile().read(text);
  }

  /** A full run that passes, with one further member. */
  private static String with(String member) {
    return "{\"simulationName\":\"n\",\"simulationSpeed\":7,\"allMachines\":true," + member + "}";
  }

  private static List<String> values(RunForm form) {
    return List.of(form.name, form.speed, form.mode, form.machineKeys(), form.errorChance, form.nonRecoverableShare,
        form.retries, form.recoveryTime, form.redCount, form.blueCount, form.packageOrder, form.seed,
        "" + form.verboseLog);
  }

  private static RunForm aRun() {
    RunForm form = new RunForm();
    form.name = "A \"quoted\" \\ name\twith\u0001 control, ü and 😀";
    form.speed = "10";
    form.selectedKeys = List.of("highBay", "sortingLine");
    form.errorChance = "30";
    form.nonRecoverableShare = "10";
    form.retries = "4";
    form.recoveryTime = "7";
    form.redCount = "2";
    form.blueCount = "3";
    form.packageOrder = RunForm.RANDOM;
    form.seed = "2147483647";
    form.verboseLog = true;
    return form;
  }

  @Test
  void writesExactlyTheThirteenKeys() throws JsonProcessingException {
    Map<?, ?> written = new ObjectMapper().readValue(RunConfigFile.json(aRun()), Map.class);

    assertEquals(KEYS, new ArrayList<>(written.keySet()));
    assertEquals(List.of(aRun().name, 10, false, "sortingLine,highBay", 30, 10, 4, 7, 2, 3, "RANDOM", 2147483647, true),
        new ArrayList<>(written.values()));
  }

  @Test
  void namesTheFileAfterTheRun() {
    assertEquals("Simulation 1.json", RunConfigFile.fileName("Simulation 1"));
    assertEquals("a_b_ _c__.json", RunConfigFile.fileName("a/b: \"c\"?"));
    assertEquals("_________.json", RunConfigFile.fileName("\\*<>|:/?\""));
  }

  @Test
  void readsWhatItWrites() {
    RunForm written = aRun();

    RunConfigFile.Content content = read(RunConfigFile.json(written));

    assertEquals("", content.problem);
    assertEquals(values(written), values(content.form));
  }

  @Test
  void givesEveryMissingKeyItsDefault() {
    String minimal = "{\"simulationName\":\"n\",\"simulationSpeed\":1,\"allMachines\":true}";
    List<String> defaults = List.of("n", "1", "full", "", "0", "0", "2", "0", "1", "1", "COLOR_SORTED", "0", "false");

    assertEquals(defaults, values(read(minimal).form));
    assertEquals("", read(minimal).problem);
    String nulls = with("\"maxRetriesPerPackage\":null,\"redPackagesCount\":null,\"packageOrder\":null,"
        + "\"randomSeed\":null,\"verboseLog\":null,\"machineKeys\":null,\"unknown\":{\"x\":1}");
    assertEquals(List.of("n", "7", "full", "", "0", "0", "2", "0", "1", "1", "COLOR_SORTED", "0", "false"),
        values(read(nulls).form));
    assertEquals("", read(nulls).problem);
    // a missing name, speed or mode is that of an empty value
    assertEquals("The name is blank", read("{\"simulationSpeed\":1,\"allMachines\":true}").problem);
    assertEquals("simulationSpeed must be a whole number from 1 to 2147483647",
        read("{\"simulationName\":\"n\",\"allMachines\":true}").problem);
    assertEquals("No machine is selected for the partial run",
        read("{\"simulationName\":\"n\",\"simulationSpeed\":1}").problem);
  }

  @Test
  void tellsAnEmptyObjectFromNoObject() {
    assertEquals("simulationSpeed must be a whole number from 1 to 2147483647", read("{}").problem);
  }

  @Test
  void acceptsAnyWholeSpeedFromOne() {
    assertEquals("", read(with("\"randomSeed\":0")).problem);
    assertEquals("7", read(with("\"randomSeed\":0")).form.speed);
  }

  @Test
  void refusesWhatIsNoJsonObject() {
    for (String text : List.of("", "not json", "[1]", "3", "\"text\"", "null", "{\"a\":1} tail")) {
      assertEquals("The file is not a JSON object", read(text).problem, text);
    }
  }

  @Test
  void refusesValuesOfAWrongTypeOrOutsideTheirRange() {
    String upTo = " to 2147483647";
    Map<String, String> refusals = Map.ofEntries(
        Map.entry("\"simulationName\":5", "simulationName must be text"),
        Map.entry("\"simulationSpeed\":0", "simulationSpeed must be a whole number from 1" + upTo),
        Map.entry("\"simulationSpeed\":1.5", "simulationSpeed must be a whole number from 1" + upTo),
        Map.entry("\"allMachines\":\"true\"", "allMachines must be true or false"),
        Map.entry("\"machineKeys\":[\"highBay\"]", "machineKeys must be text"),
        Map.entry("\"machineKeys\":\"sortingLine,oven\"", "Unknown machine 'oven' in machineKeys"),
        Map.entry("\"errorChancePercent\":-1", "errorChancePercent must be a whole number from 0" + upTo),
        Map.entry("\"errorChancePercent\":101", "The error chance is above 100 %"),
        Map.entry("\"nonRecoverableErrorChancePercent\":101",
            "nonRecoverableErrorChancePercent must be a whole number from 0 to 100"),
        Map.entry("\"maxRetriesPerPackage\":-2", "maxRetriesPerPackage must be a whole number from 0" + upTo),
        Map.entry("\"errorRecoveryTimeSec\":2147483648", "errorRecoveryTimeSec must be a whole number from 0" + upTo),
        Map.entry("\"redPackagesCount\":\"2\"", "redPackagesCount must be a whole number from 0 to 100000"),
        Map.entry("\"bluePackagesCount\":100001", "bluePackagesCount must be a whole number from 0 to 100000"),
        Map.entry("\"redPackagesCount\":0,\"bluePackagesCount\":0", "There is no workpiece"),
        Map.entry("\"packageOrder\":\"SORTED\"", "packageOrder must be COLOR_SORTED or RANDOM"),
        Map.entry("\"randomSeed\":-1", "randomSeed must be a whole number from 0" + upTo),
        Map.entry("\"verboseLog\":1", "verboseLog must be true or false"),
        Map.entry("\"simulationName\":\"  \"", "The name is blank"));

    refusals.forEach((member, problem) -> assertEquals(problem, read(with(member)).problem, member));
  }

  @Test
  void limitsTheWorkpiecesAsTheBackendDoes() {
    assertEquals(DtpsConstants.MAX_WORKPIECES_PER_COLOUR, DtpsUiConstants.MAX_WORKPIECES_PER_COLOUR);
    assertTrue(read(with("\"redPackagesCount\":100000,\"bluePackagesCount\":100000")).problem.isEmpty());
    RunForm form = aRun();
    form.blueCount = "100001";
    assertFalse(form.problem().isEmpty());
    assertEquals("Blue workpieces must be a whole number from 0 to 100000", form.problem());
  }
}
