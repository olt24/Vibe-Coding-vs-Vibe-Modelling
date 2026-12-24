package com.SE.Vibe.Coding_Base.monitoring;

import com.SE.Vibe.Coding_Base.ingestion.AcceptedMessageListener;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

/**
 * Counts accepted messages per machine (MON-5). At every STATS_UPDATE_INTERVAL-th message
 * of a machine the invented CO2 and energy use of that many events is added to the totals.
 */
@Service
public class MetricsService implements AcceptedMessageListener {

	private static final Logger LOG = LoggerFactory.getLogger(MetricsService.class);

	private final StatsService stats;
	private final Map<String, Long> counts = new TreeMap<>();
	private boolean changedSinceLog;

	public MetricsService(StatsService stats) {
		this.stats = stats;
	}

	@Override
	public synchronized void onAccepted(MonitoringMachine machine, String signal) {
		long count = counts.merge(machine.getMachineId(), 1L, Long::sum);
		changedSinceLog = true;
		if (count % Constants.STATS_UPDATE_INTERVAL == 0) {
			stats.addTotals(Constants.STATS_UPDATE_INTERVAL * machine.getCo2PerEvent(),
					Constants.STATS_UPDATE_INTERVAL * machine.getElectricityKwhPerEvent());
		}
	}

	/** Accepted-message count of every machine that has one, by machine ID. */
	public synchronized Map<String, Long> counts() {
		return new TreeMap<>(counts);
	}

	/** Log lines for the periodic count log; empty if nothing was accepted since the last call. */
	public synchronized List<String> takeLogLines() {
		List<String> lines = new ArrayList<>();
		if (!changedSinceLog) {
			return lines;
		}
		changedSinceLog = false;
		counts.forEach((id, n) -> lines.add("Accepted messages " + id + ": " + n));
		return lines;
	}

	@Scheduled(fixedRate = 10_000)
	public void logCounts() {
		for (String line : takeLogLines()) {
			LOG.info(line);
		}
	}
}
