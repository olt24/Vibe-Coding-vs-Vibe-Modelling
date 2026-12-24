package com.SE.Vibe.Coding_Base.monitoring;

import java.math.BigDecimal;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.function.Consumer;

import org.springframework.stereotype.Component;

/**
 * Holds the current global statistics and writes every change through to the database. The totals are added
 * in decimal arithmetic, so that sums of factors such as 0.1 kWh stay exact.
 */
@Component
public class GlobalStatsService {

	private final GlobalStatsRepository repository;
	private final List<Consumer<GlobalStats>> changeListeners = new CopyOnWriteArrayList<>();
	private int healthScore;
	private BigDecimal co2;
	private BigDecimal energy;

	public GlobalStatsService(GlobalStatsRepository repository) {
		this.repository = repository;
		GlobalStats stored = repository.get();
		healthScore = stored.healthScore();
		co2 = BigDecimal.valueOf(stored.totalCo2Emissions());
		energy = BigDecimal.valueOf(stored.totalEnergyConsumption());
	}

	public synchronized GlobalStats current() {
		return new GlobalStats(healthScore, co2.doubleValue(), energy.doubleValue());
	}

	/** Adds a listener that is told the new statistics whenever a value changes. */
	public void addChangeListener(Consumer<GlobalStats> listener) {
		changeListeners.add(listener);
	}

	/** Adds CO2 in g and energy in kWh to the totals. */
	synchronized void add(BigDecimal addedCo2, BigDecimal addedEnergy) {
		if (addedCo2.signum() == 0 && addedEnergy.signum() == 0) {
			return;
		}
		co2 = co2.add(addedCo2);
		energy = energy.add(addedEnergy);
		changed();
	}

	synchronized void setHealthScore(int score) {
		if (score != healthScore) {
			healthScore = score;
			changed();
		}
	}

	private void changed() {
		GlobalStats stats = current();
		repository.update(stats);
		changeListeners.forEach(listener -> listener.accept(stats));
	}
}
