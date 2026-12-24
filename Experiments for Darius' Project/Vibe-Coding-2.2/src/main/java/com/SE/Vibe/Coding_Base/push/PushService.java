package com.SE.Vibe.Coding_Base.push;

import com.SE.Vibe.Coding_Base.ingestion.MachineChangeListener;
import com.SE.Vibe.Coding_Base.ingestion.StatsChangeListener;
import com.SE.Vibe.Coding_Base.monitoring.GlobalStats;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringMachine;
import com.SE.Vibe.Coding_Base.scheduling.SchedulesListener;
import com.SE.Vibe.Coding_Base.simulation.SimulationListener;
import com.SE.Vibe.Coding_Base.simulation.SimulationViews.Details;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import javax.annotation.PreDestroy;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

/**
 * Pushes {@code simulation} and {@code simulationLog} messages of runs at once; they are already paced by the run
 * service (tick of 250 ms, logs at most once a second).
 * Pushes {@code machine} and {@code stats} messages to the UI (GEN-2, PER-2). A state change goes out at once; other
 * machine changes wait at most {@link #COALESCE_MS} and are merged per machine, last value wins. Every message is
 * serialised on the calling (ingest) thread, so a message is always a consistent snapshot.
 */
@Service
public class PushService implements MachineChangeListener, StatsChangeListener, SimulationListener, SchedulesListener {

	/** Maximum wait of a non-state change; below the 250 ms of the plan to leave room for sending. */
	static final long COALESCE_MS = 200;

	private record Pending(int lineIndex, String json) {
	}

	private static final Logger log = LoggerFactory.getLogger(PushService.class);

	private final PushSessions sessions;
	private final ObjectMapper mapper = new ObjectMapper();
	private final Object lock = new Object();
	private final Map<String, Pending> pending = new HashMap<>();
	private boolean flushScheduled;
	private final ScheduledExecutorService scheduler = Executors.newSingleThreadScheduledExecutor(r -> {
		Thread t = new Thread(r, "push-flush");
		t.setDaemon(true);
		return t;
	});

	public PushService(PushSessions sessions) {
		this.sessions = sessions;
	}

	@PreDestroy
	void stop() {
		scheduler.shutdownNow();
	}

	@Override
	public void onMachineChanged(MonitoringMachine machine, boolean stateChanged) {
		String json = json("machine", machine);
		if (json == null) {
			return;
		}
		synchronized (lock) {
			if (stateChanged) {
				pending.remove(machine.getMachineId());
				sessions.broadcast(json);
			} else {
				pending.put(machine.getMachineId(), new Pending(machine.getLineIndex(), json));
				if (!flushScheduled) {
					flushScheduled = true;
					scheduler.schedule(this::flush, COALESCE_MS, TimeUnit.MILLISECONDS);
				}
			}
		}
	}

	@Override
	public void onStatsChanged(GlobalStats stats) {
		String json = json("stats", stats);
		if (json != null) {
			synchronized (lock) {
				sessions.broadcast(json);
			}
		}
	}

	/** Schedules changed: a message without data makes open views refetch. */
	@Override
	public void onSchedulesChanged() {
		String json = json("schedules", Map.of());
		if (json != null) {
			synchronized (lock) {
				sessions.broadcast(json);
			}
		}
	}

	@Override
	public void onRun(Details run) {
		String json = json("simulation", run.withoutLogs());
		if (json != null) {
			synchronized (lock) {
				sessions.broadcast(json);
			}
		}
	}

	@Override
	public void onLog(long simulationId, String slotKey, List<String> lines) {
		String json = json("simulationLog", Map.of("simulationId", simulationId, "slotKey", slotKey, "lines", lines));
		if (json != null) {
			synchronized (lock) {
				sessions.broadcast(json);
			}
		}
	}

	private void flush() {
		try {
			synchronized (lock) {
				flushScheduled = false;
				List<Pending> due = new ArrayList<>(pending.values());
				pending.clear();
				due.sort(Comparator.comparingInt(Pending::lineIndex));
				for (Pending p : due) {
					sessions.broadcast(p.json());
				}
			}
		} catch (RuntimeException e) {
			log.error("Push flush failed", e);
		}
	}

	private String json(String type, Object data) {
		try {
			return mapper.writeValueAsString(Map.of("type", type, "data", data));
		} catch (JsonProcessingException e) {
			log.error("Cannot serialise a {} message", type, e);
			return null;
		}
	}
}
