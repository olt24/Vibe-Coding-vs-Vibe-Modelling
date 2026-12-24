package com.SE.Vibe.Coding_Base.monitoring;

import java.math.BigDecimal;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import com.SE.Vibe.Coding_Base.ingestion.AcceptedMessageListener;

/**
 * Counts the accepted messages of each machine and derives the invented totals from them (SRS MON-5). A
 * change of a machine's state, which only a message can cause, recomputes the health score.
 */
@Component
public class MessageMetrics implements AcceptedMessageListener {

	/** At every this many messages of a machine its factors are added to the totals. */
	static final int STATS_UPDATE_INTERVAL = 100;

	private static final Logger LOG = LoggerFactory.getLogger(MessageMetrics.class);

	private final MachineRegistry registry;
	private final GlobalStatsService stats;
	private final HealthScoreService healthScore;
	private final Map<String, Long> counts = new LinkedHashMap<>();
	private final Map<String, MachineState> states = new LinkedHashMap<>();
	private long loggedTotal;

	public MessageMetrics(MachineRegistry registry, GlobalStatsService stats, HealthScoreService healthScore) {
		this.registry = registry;
		this.stats = stats;
		this.healthScore = healthScore;
		for (MonitoringMachine machine : registry.machines()) {
			counts.put(machine.getMachineId(), 0L);
			states.put(machine.getMachineId(), machine.getState());
		}
	}

	@Override
	public void accepted(MonitoringMachine machine) {
		synchronized (registry.lock()) {
			long count = counts.merge(machine.getMachineId(), 1L, Long::sum);
			if (count % STATS_UPDATE_INTERVAL == 0) {
				stats.add(block(machine.getCo2PerEvent()), block(machine.getElectricityKwhPerEvent()));
			}
			if (states.put(machine.getMachineId(), machine.getState()) != machine.getState()) {
				healthScore.recompute();
			}
		}
	}

	/** The accepted messages of each machine, by machine ID in line order. */
	public Map<String, Long> counts() {
		synchronized (registry.lock()) {
			return new LinkedHashMap<>(counts);
		}
	}

	@Scheduled(fixedRate = 10_000)
	void logCounts() {
		changedCounts().ifPresent(LOG::info);
	}

	/** The line to log, if any message was accepted since the last one. */
	Optional<String> changedCounts() {
		synchronized (registry.lock()) {
			long total = counts.values().stream().mapToLong(Long::longValue).sum();
			if (total == loggedTotal) {
				return Optional.empty();
			}
			loggedTotal = total;
			return Optional.of(registry.machines().stream()
					.map(machine -> machine.getDisplayName() + " " + counts.get(machine.getMachineId()))
					.collect(Collectors.joining(", ", "Accepted messages: ", "")));
		}
	}

	private static BigDecimal block(double factor) {
		return BigDecimal.valueOf(factor).multiply(BigDecimal.valueOf(STATS_UPDATE_INTERVAL));
	}
}
