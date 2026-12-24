package com.SE.Vibe.Coding_Base.simulation.run;

import static org.junit.jupiter.api.Assertions.*;

import com.SE.Vibe.Coding_Base.simulation.PackageOrder;
import com.SE.Vibe.Coding_Base.simulation.SlotKey;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.util.List;
import org.junit.jupiter.api.Test;

class SimulationRequestParserTest {

	private static final ObjectMapper M = new ObjectMapper();

	private static JsonNode json(String s) {
		try {
			return M.readTree(s);
		} catch (Exception e) {
			throw new RuntimeException(e);
		}
	}

	private static RunConfig ok(String body) {
		return SimulationRequestParser.parse(json(body));
	}

	private static String refused(String body) {
		return assertThrows(ValidationException.class, () -> SimulationRequestParser.parse(json(body))).getMessage();
	}

	@Test
	void defaultsOfSim9ForMissingKeys() {
		RunConfig c = ok("{\"simulationName\":\"A\",\"allMachines\":true}");
		assertEquals("A", c.name());
		assertEquals(1, c.speed());
		assertTrue(c.fullRun());
		assertEquals(List.of(SlotKey.values()), c.slots());
		assertEquals(0, c.errorChancePercent());
		assertEquals(0, c.nonRecoverableErrorChancePercent());
		assertEquals(2, c.maxRetriesPerPackage());
		assertEquals(0, c.errorRecoveryTimeSec());
		assertEquals(1, c.redPackagesCount());
		assertEquals(1, c.bluePackagesCount());
		assertEquals(PackageOrder.COLOR_SORTED, c.packageOrder());
		assertEquals(0, c.randomSeed());
		assertFalse(c.verboseLog());
	}

	@Test
	void everyKeyIsRead() {
		RunConfig c = ok("{\"simulationName\":\"X\",\"simulationSpeed\":100,\"allMachines\":false,\"machineKeys\":\"highBay,sortingLine\","
				+ "\"errorChancePercent\":30,\"nonRecoverableErrorChancePercent\":10,\"maxRetriesPerPackage\":4,"
				+ "\"errorRecoveryTimeSec\":7,\"redPackagesCount\":3,\"bluePackagesCount\":0,\"packageOrder\":\"RANDOM\","
				+ "\"randomSeed\":42,\"verboseLog\":true}");
		assertEquals(100, c.speed());
		assertFalse(c.fullRun());
		assertEquals("highBay,sortingLine", c.machineKeys(), "stored as sent");
		assertEquals(List.of(SlotKey.SORTING_LINE, SlotKey.HIGH_BAY), c.slots(), "slots in line order");
		assertEquals(30, c.errorChancePercent());
		assertEquals(10, c.nonRecoverableErrorChancePercent());
		assertEquals(4, c.maxRetriesPerPackage());
		assertEquals(7, c.errorRecoveryTimeSec());
		assertEquals(3, c.redPackagesCount());
		assertEquals(0, c.bluePackagesCount());
		assertEquals(PackageOrder.RANDOM, c.packageOrder());
		assertEquals(42, c.randomSeed());
		assertTrue(c.verboseLog());
		assertEquals(7000, c.toParameters().errorRecoveryTimeMs());
	}

	@Test
	void machineKeysWithSpacesAreAcceptedAndStoredAsSent() {
		RunConfig c = ok("{\"simulationName\":\"X\",\"machineKeys\":\"vacuumGripper-2, conveyorBelt\"}");
		assertEquals("vacuumGripper-2, conveyorBelt", c.machineKeys());
		assertEquals(List.of(SlotKey.CONVEYOR_BELT, SlotKey.VACUUM_GRIPPER_2), c.slots());
	}

	@Test
	void aFullRunIgnoresTheMachineKeys() {
		RunConfig c = ok("{\"simulationName\":\"X\",\"allMachines\":true,\"machineKeys\":\"nonsense\"}");
		assertEquals(6, c.slots().size());
		assertEquals("nonsense", c.machineKeys());
		assertEquals(6, ok("{\"simulationName\":\"X\",\"allMachines\":true,\"machineKeys\":5}").slots().size());
	}

	@Test
	void anyIntegerSpeedAtLeastOneIsAccepted() {
		assertEquals(7, ok("{\"simulationName\":\"X\",\"allMachines\":true,\"simulationSpeed\":7}").speed());
		assertEquals(Integer.MAX_VALUE, ok("{\"simulationName\":\"X\",\"allMachines\":true,\"simulationSpeed\":2147483647}").speed());
	}

	@Test
	void unknownKeysAreIgnored() {
		assertNotNull(ok("{\"simulationName\":\"X\",\"allMachines\":true,\"colour\":\"green\",\"extra\":{\"a\":1}}"));
	}

	@Test
	void refusesBlankOrMissingOrWrongTypeName() {
		assertTrue(refused("{\"simulationName\":\"\",\"allMachines\":true}").contains("simulationName"));
		assertTrue(refused("{\"simulationName\":\"   \",\"allMachines\":true}").contains("simulationName"));
		assertTrue(refused("{\"allMachines\":true}").contains("simulationName"));
		assertTrue(refused("{\"simulationName\":5,\"allMachines\":true}").contains("simulationName"));
	}

	@Test
	void refusesSpeedBelowOneOrNotAnInteger() {
		assertTrue(refused("{\"simulationName\":\"X\",\"allMachines\":true,\"simulationSpeed\":0}").contains("simulationSpeed"));
		assertTrue(refused("{\"simulationName\":\"X\",\"allMachines\":true,\"simulationSpeed\":-5}").contains("simulationSpeed"));
		assertTrue(refused("{\"simulationName\":\"X\",\"allMachines\":true,\"simulationSpeed\":1.5}").contains("whole number"));
		assertTrue(refused("{\"simulationName\":\"X\",\"allMachines\":true,\"simulationSpeed\":\"10\"}").contains("whole number"));
	}

	@Test
	void refusesPartialRunsWithoutMachinesAndBadKeys() {
		assertTrue(refused("{\"simulationName\":\"X\",\"allMachines\":false,\"machineKeys\":\"\"}").contains("at least one machine"));
		assertTrue(refused("{\"simulationName\":\"X\"}").contains("at least one machine"));
		assertTrue(refused("{\"simulationName\":\"X\",\"machineKeys\":\"robotArm\"}").contains("robotArm"));
		assertTrue(refused("{\"simulationName\":\"X\",\"machineKeys\":\"sortingLine,sortingLine\"}").contains("twice"));
		assertTrue(refused("{\"simulationName\":\"X\",\"machineKeys\":\"sortingLine,,highBay\"}").contains("empty entry"));
		assertTrue(refused("{\"simulationName\":\"X\",\"machineKeys\":\"vacuumGripper\"}").contains("vacuumGripper"));
		assertTrue(refused("{\"simulationName\":\"X\",\"machineKeys\":7}").contains("machineKeys"));
	}

	@Test
	void refusesChancesOutsideZeroToHundred() {
		assertTrue(refused("{\"simulationName\":\"X\",\"allMachines\":true,\"errorChancePercent\":101}").contains("errorChancePercent"));
		assertTrue(refused("{\"simulationName\":\"X\",\"allMachines\":true,\"errorChancePercent\":-1}").contains("errorChancePercent"));
		assertTrue(refused("{\"simulationName\":\"X\",\"allMachines\":true,\"nonRecoverableErrorChancePercent\":150}")
				.contains("nonRecoverableErrorChancePercent"));
		assertNotNull(ok("{\"simulationName\":\"X\",\"allMachines\":true,\"errorChancePercent\":100,\"nonRecoverableErrorChancePercent\":0}"));
	}

	@Test
	void refusesNegativeCountsAndNoWorkpieces() {
		assertTrue(refused("{\"simulationName\":\"X\",\"allMachines\":true,\"maxRetriesPerPackage\":-1}").contains("maxRetriesPerPackage"));
		assertTrue(refused("{\"simulationName\":\"X\",\"allMachines\":true,\"errorRecoveryTimeSec\":-1}").contains("errorRecoveryTimeSec"));
		assertTrue(refused("{\"simulationName\":\"X\",\"allMachines\":true,\"redPackagesCount\":-1}").contains("redPackagesCount"));
		assertTrue(refused("{\"simulationName\":\"X\",\"allMachines\":true,\"bluePackagesCount\":-3}").contains("bluePackagesCount"));
		assertTrue(refused("{\"simulationName\":\"X\",\"allMachines\":true,\"redPackagesCount\":0,\"bluePackagesCount\":0}")
				.contains("at least one workpiece"));
		assertNotNull(ok("{\"simulationName\":\"X\",\"allMachines\":true,\"redPackagesCount\":0,\"bluePackagesCount\":1}"));
	}

	@Test
	void refusesBadOrderAndSeed() {
		assertTrue(refused("{\"simulationName\":\"X\",\"allMachines\":true,\"packageOrder\":\"SHUFFLED\"}").contains("packageOrder"));
		assertTrue(refused("{\"simulationName\":\"X\",\"allMachines\":true,\"packageOrder\":\"random\"}").contains("packageOrder"));
		assertTrue(refused("{\"simulationName\":\"X\",\"allMachines\":true,\"packageOrder\":3}").contains("packageOrder"));
		assertTrue(refused("{\"simulationName\":\"X\",\"allMachines\":true,\"randomSeed\":-1}").contains("randomSeed"));
		assertTrue(refused("{\"simulationName\":\"X\",\"allMachines\":true,\"randomSeed\":2147483648}").contains("randomSeed"));
		assertEquals(Integer.MAX_VALUE, ok("{\"simulationName\":\"X\",\"allMachines\":true,\"randomSeed\":2147483647}").randomSeed());
	}

	@Test
	void refusesWrongTypesFractionsAndOverflow() {
		assertTrue(refused("{\"simulationName\":\"X\",\"allMachines\":\"yes\"}").contains("allMachines"));
		assertTrue(refused("{\"simulationName\":\"X\",\"allMachines\":true,\"verboseLog\":1}").contains("verboseLog"));
		assertTrue(refused("{\"simulationName\":\"X\",\"allMachines\":true,\"errorChancePercent\":12.5}").contains("whole number"));
		assertTrue(refused("{\"simulationName\":\"X\",\"allMachines\":true,\"errorChancePercent\":10.0}").contains("whole number"));
		assertTrue(refused("{\"simulationName\":\"X\",\"allMachines\":true,\"redPackagesCount\":\"5\"}").contains("whole number"));
		assertTrue(refused("{\"simulationName\":\"X\",\"allMachines\":true,\"redPackagesCount\":99999999999}").contains("32 bits"));
	}

	@Test
	void refusesBodiesThatAreNotObjects() {
		assertThrows(ValidationException.class, () -> SimulationRequestParser.parse(json("[1,2]")));
		assertThrows(ValidationException.class, () -> SimulationRequestParser.parse(json("\"x\"")));
		assertThrows(ValidationException.class, () -> SimulationRequestParser.parse(null));
	}
}
