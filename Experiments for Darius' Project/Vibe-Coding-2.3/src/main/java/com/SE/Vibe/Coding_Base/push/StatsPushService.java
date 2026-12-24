package com.SE.Vibe.Coding_Base.push;

import com.SE.Vibe.Coding_Base.monitoring.GlobalStats;
import com.SE.Vibe.Coding_Base.monitoring.StatsChangeListener;
import org.springframework.stereotype.Service;

/** Pushes the statistics whenever their values change. */
@Service
public class StatsPushService implements StatsChangeListener {

	private final PushHandler handler;

	public StatsPushService(PushHandler handler) {
		this.handler = handler;
	}

	@Override
	public void onStatsChanged(GlobalStats stats) {
		handler.broadcast("stats", stats);
	}
}
