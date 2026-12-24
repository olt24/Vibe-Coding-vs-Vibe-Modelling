package com.SE.Vibe.Coding_Base.simulation;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.fasterxml.jackson.databind.ObjectMapper;
import java.util.List;
import org.junit.jupiter.api.Test;

class RunRequestParserTest {

	static final String FULL = "{\"simulationName\":\"Run\",\"simulationSpeed\":10,\"allMachines\":true";

	private static RunRequest parse(String json) {
		try {
			return RunRequestParser.parse(new ObjectMapper().readTree(json));
		} catch (com.fasterxml.jackson.core.JsonProcessingException e) {
			throw new AssertionError(e);
		}
	}

	private static void refused(String json, String key) {
		InvalidRequestException e = assertThrows(InvalidRequestException.class, () -> parse(json), json);
		assertTrue(e.getMessage().contains(key), "message '" + e.getMessage() + "' should name " + key + " for " + json);
	}

	private static String full(String extra) {
		return FULL + (extra.isEmpty() ? "" : "," + extra) + "}";
	}

	private static String partial(String keys) {
		return "{\"simulationName\":\"Run\",\"simulationSpeed\":10,\"allMachines\":false,\"machineKeys\":" + keys + "}";
	}

	// ---- acceptance and defaults ----

	@Test
	void aMinimalFullRunTakesTheDefaultsOfSim9() {
		RunRequest r = parse(full(""));
		assertEquals("Run", r.name());
		assertEquals(10, r.speed());
		assertTrue(r.full());
		assertEquals(2, r.maxRetries());
		assertEquals(1, r.red());
		assertEquals(1, r.blue());
		assertEquals(PackageOrder.COLOR_SORTED, r.order());
		assertEquals(0, r.errorChancePercent());
		assertEquals(0, r.nonRecoverableErrorChancePercent());
		assertEquals(0, r.recoverySec());
		assertEquals(0, r.seed());
		assertFalse(r.verbose());
		assertEquals("", r.machineKeys());
		assertTrue(r.slotKeys().isEmpty());
	}

	@Test
	void everyKeyIsRead() {
		RunRequest r = parse("{\"simulationName\":\"N\",\"simulationSpeed\":7,\"allMachines\":false,\"machineKeys\":\"highBay,sortingLine\","
				+ "\"errorChancePercent\":30,\"nonRecoverableErrorChancePercent\":10,\"maxRetriesPerPackage\":4,"
				+ "\"errorRecoveryTimeSec\":5,\"redPackagesCount\":3,\"bluePackagesCount\":2,\"packageOrder\":\"RANDOM\","
				+ "\"randomSeed\":42,\"verboseLog\":true}");
		assertEquals(7, r.speed());
		assertFalse(r.full());
		assertEquals(List.of("sortingLine", "highBay"), r.slotKeys(), "in line order");
		assertEquals(30, r.errorChancePercent());
		assertEquals(10, r.nonRecoverableErrorChancePercent());
		assertEquals(4, r.maxRetries());
		assertEquals(5, r.recoverySec());
		assertEquals(3, r.red());
		assertEquals(2, r.blue());
		assertEquals(PackageOrder.RANDOM, r.order());
		assertEquals(42, r.seed());
		assertTrue(r.verbose());
	}

	@Test
	void anySpeedOfAtLeastOneIsAcceptedNotOnlyThePresets() {
		for (int speed : new int[] { 1, 7, 10_000, 123_457, Integer.MAX_VALUE }) {
			assertEquals(speed, parse("{\"simulationName\":\"A\",\"simulationSpeed\":" + speed + ",\"allMachines\":true}").speed());
		}
	}

	@Test
	void unknownKeysAreIgnoredAndNullsCountAsMissing() {
		RunRequest r = parse(full("\"extra\":[1,2],\"verboseLog\":null,\"redPackagesCount\":null"));
		assertEquals(1, r.red());
		assertFalse(r.verbose());
	}

	@Test
	void aSeedUpToTheLargest32BitIntegerIsAccepted() {
		assertEquals(Integer.MAX_VALUE, parse(full("\"randomSeed\":2147483647")).seed());
		assertEquals(0, parse(full("\"randomSeed\":0")).seed());
	}

	@Test
	void aFullRunIgnoresMachineKeysButKeepsThemAsSent() {
		RunRequest r = parse(full("\"machineKeys\":\"not, a key!\""));
		assertTrue(r.full());
		assertEquals("not, a key!", r.machineKeys());
		assertTrue(r.slotKeys().isEmpty());
	}

	@Test
	void aPartialRunKeepsTheTextAsSentAndTrimsTheKeys() {
		RunRequest r = parse(partial("\" highBay, sortingLine \""));
		assertEquals(" highBay, sortingLine ", r.machineKeys());
		assertEquals(List.of("sortingLine", "highBay"), r.slotKeys());
	}

	@Test
	void bothGripperSlotsCanBeSelected() {
		assertEquals(List.of("vacuumGripper-1", "vacuumGripper-2"), parse(partial("\"vacuumGripper-2,vacuumGripper-1\"")).slotKeys());
	}

	// ---- refusals (SIM-1, I-9) ----

	@Test
	void theBodyMustBeAJsonObject() {
		for (String body : List.of("[]", "\"text\"", "42", "null", "true")) {
			refused(body, "JSON object");
		}
		assertThrows(InvalidRequestException.class, () -> RunRequestParser.parse(null));
	}

	@Test
	void theNameMustNotBeBlankOrMissingOrNotText() {
		refused("{\"simulationName\":\"\",\"simulationSpeed\":1,\"allMachines\":true}", "simulationName");
		refused("{\"simulationName\":\"   \",\"simulationSpeed\":1,\"allMachines\":true}", "simulationName");
		refused("{\"simulationSpeed\":1,\"allMachines\":true}", "simulationName");
		refused("{\"simulationName\":5,\"simulationSpeed\":1,\"allMachines\":true}", "simulationName");
	}

	@Test
	void theSpeedMustBeAnIntegerOfAtLeastOne() {
		for (String speed : List.of("0", "-1", "1.5", "1.0", "\"10\"", "2147483648", "true", "[]")) {
			refused("{\"simulationName\":\"A\",\"simulationSpeed\":" + speed + ",\"allMachines\":true}", "simulationSpeed");
		}
		refused("{\"simulationName\":\"A\",\"allMachines\":true}", "simulationSpeed"); // missing is 0
	}

	@Test
	void theChancesMustBeIntegersFromZeroTo100() {
		for (String chance : List.of("-1", "101", "5.5", "\"5\"", "1000000000000")) {
			refused(full("\"errorChancePercent\":" + chance), "errorChancePercent");
			refused(full("\"nonRecoverableErrorChancePercent\":" + chance), "nonRecoverableErrorChancePercent");
		}
		assertEquals(100, parse(full("\"errorChancePercent\":100")).errorChancePercent());
		assertEquals(0, parse(full("\"errorChancePercent\":0")).errorChancePercent());
	}

	@Test
	void retriesAndRecoveryTimeMustNotBeNegativeOrFractional() {
		refused(full("\"maxRetriesPerPackage\":-1"), "maxRetriesPerPackage");
		refused(full("\"maxRetriesPerPackage\":1.5"), "maxRetriesPerPackage");
		refused(full("\"errorRecoveryTimeSec\":-1"), "errorRecoveryTimeSec");
		refused(full("\"errorRecoveryTimeSec\":\"1\""), "errorRecoveryTimeSec");
		assertEquals(0, parse(full("\"maxRetriesPerPackage\":0")).maxRetries());
	}

	@Test
	void workpieceCountsMustNotBeNegativeAndNotBothZero() {
		refused(full("\"redPackagesCount\":-1"), "redPackagesCount");
		refused(full("\"bluePackagesCount\":-1"), "bluePackagesCount");
		refused(full("\"redPackagesCount\":0,\"bluePackagesCount\":0"), "PackagesCount");
		assertEquals(0, parse(full("\"redPackagesCount\":0")).red());
		assertEquals(0, parse(full("\"bluePackagesCount\":0")).blue());
	}

	@Test
	void thePackageOrderMustBeOneOfTheTwoNamesInUpperCase() {
		refused(full("\"packageOrder\":\"color_sorted\""), "packageOrder");
		refused(full("\"packageOrder\":\"SHUFFLED\""), "packageOrder");
		refused(full("\"packageOrder\":1"), "packageOrder");
		assertEquals(PackageOrder.RANDOM, parse(full("\"packageOrder\":\"RANDOM\"")).order());
	}

	@Test
	void theSeedMustBeAnIntegerFromZeroTo2ToThe31Minus1() {
		for (String seed : List.of("-1", "2147483648", "1.5", "\"42\"")) {
			refused(full("\"randomSeed\":" + seed), "randomSeed");
		}
	}

	@Test
	void booleansMustBeBooleans() {
		refused("{\"simulationName\":\"A\",\"simulationSpeed\":1,\"allMachines\":\"true\"}", "allMachines");
		refused("{\"simulationName\":\"A\",\"simulationSpeed\":1,\"allMachines\":1}", "allMachines");
		refused(full("\"verboseLog\":\"yes\""), "verboseLog");
	}

	@Test
	void aPartialRunNeedsAtLeastOneKnownSlotNamedOnce() {
		refused("{\"simulationName\":\"A\",\"simulationSpeed\":1}", "machineKeys"); // no keys, not a full run
		refused(partial("\"\""), "machineKeys");
		refused(partial("\"   \""), "machineKeys");
		refused(partial("\",\""), "machineKeys");
		refused(partial("\"sortingLine,,highBay\""), "machineKeys");
		refused(partial("\"punching\""), "punching");
		refused(partial("\"vacuumGripper\""), "vacuumGripper");
		refused(partial("\"sortingLine,sortingLine\""), "twice");
		refused(partial("\"sortingLine, sortingLine\""), "twice");
		refused(partial("[\"sortingLine\"]"), "machineKeys");
		refused(partial("5"), "machineKeys");
		for (SlotDefinition def : Slots.ALL) {
			assertEquals(List.of(def.key()), parse(partial("\"" + def.key() + "\"")).slotKeys());
		}
	}
}
