package com.SE.Vibe.Coding_Base.monitoring;

import java.util.List;
import javax.annotation.PostConstruct;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/**
 * Owns the line-wide statistics (SRS GlobalStats). Every change is written through to the
 * database; GET /api/stats reads the stored record. Counters and totals start at 0 when the
 * backend starts, the health score at -1 (unknown).
 */
@Service
public class StatsService {

	private final GlobalStatsRepository repository;
	private double totalCo2;
	private double totalEnergy;
	private int healthScore = -1;

	private final List<StatsChangeListener> listeners;

	@Autowired
	public StatsService(GlobalStatsRepository repository, ObjectProvider<StatsChangeListener> listeners) {
		this(repository, listeners.orderedStream().toList());
	}

	public StatsService(GlobalStatsRepository repository) {
		this(repository, List.of());
	}

	public StatsService(GlobalStatsRepository repository, List<StatsChangeListener> listeners) {
		this.repository = repository;
		this.listeners = List.copyOf(listeners);
	}

	@PostConstruct
	public synchronized void reset() {
		totalCo2 = 0;
		totalEnergy = 0;
		healthScore = -1;
		store();
	}

	public void addTotals(double co2Grams, double energyKwh) {
		GlobalStats changed;
		synchronized (this) {
			totalCo2 += co2Grams;
			totalEnergy += energyKwh;
			store();
			changed = snapshot();
		}
		notifyListeners(changed);
	}

	public void setHealthScore(int score) {
		GlobalStats changed = null;
		synchronized (this) {
			if (score != healthScore) {
				healthScore = score;
				store();
				changed = snapshot();
			}
		}
		if (changed != null) {
			notifyListeners(changed);
		}
	}

	/** Outside the lock, so a slow listener cannot block the counters. */
	private void notifyListeners(GlobalStats stats) {
		for (StatsChangeListener l : listeners) {
			try {
				l.onStatsChanged(stats);
			} catch (RuntimeException e) {
				// a failing listener must not disturb counting
			}
		}
	}

	public synchronized GlobalStats snapshot() {
		return new GlobalStats(healthScore, round(totalCo2), round(totalEnergy));
	}

	private void store() {
		repository.update(snapshot());
	}

	/** Removes floating-point dust of repeated additions (6 decimals). */
	private static double round(double v) {
		return Math.round(v * 1_000_000d) / 1_000_000d;
	}
}
