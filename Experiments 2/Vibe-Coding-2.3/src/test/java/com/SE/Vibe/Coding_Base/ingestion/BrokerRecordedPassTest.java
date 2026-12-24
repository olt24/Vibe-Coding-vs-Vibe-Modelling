package com.SE.Vibe.Coding_Base.ingestion;

import static org.junit.jupiter.api.Assertions.assertEquals;

import com.SE.Vibe.Coding_Base.monitoring.GlobalStats;
import com.SE.Vibe.Coding_Base.monitoring.GlobalStatsRepository;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringMachine;
import java.util.List;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;

/** AC-1 and AC-2 through a real broker: the whole recording, without its delays. */
class BrokerRecordedPassTest extends BrokerTestBase {

	@Autowired
	GlobalStatsRepository stats;

	@Test
	void onePassOfTheRecordingGivesTable71AndTheTotals() throws Exception {
		List<String[]> records = RecordedPassTest.readRecords();
		assertEquals(31911, records.size());
		for (String[] r : records) {
			publish(r[0], r[1]);
		}
		awaitProcessed();

		List<MonitoringMachine> line = registry.findAllInLineOrder();
		RecordedPassTest.assertTable71(line);
		List<String> ids = line.stream().map(MonitoringMachine::getMachineId).toList();
		assertEquals(List.of(4, 22, 4, 7, 4, 8), ids.stream().map(recording.changes::get).toList());
		assertEquals(List.of(1, 7, 1, 2, 1, 2), ids.stream().map(recording.phases::get).toList());

		GlobalStats totals = stats.find();
		assertEquals(41000.00, totals.getTotalCo2Emissions(), 0.005);
		assertEquals(109.21, totals.getTotalEnergyConsumption(), 0.0005);
		assertEquals(-1, totals.getHealthScore());
	}
}
