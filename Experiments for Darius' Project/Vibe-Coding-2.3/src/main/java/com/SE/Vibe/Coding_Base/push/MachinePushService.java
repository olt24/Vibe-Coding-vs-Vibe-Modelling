package com.SE.Vibe.Coding_Base.push;

import com.SE.Vibe.Coding_Base.monitoring.MachineChangeListener;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringMachine;
import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import javax.annotation.PreDestroy;
import org.springframework.stereotype.Service;

/**
 * Pushes machine changes: a state change at once; other changes are collected and sent at
 * most FLUSH_DELAY_MS later, one message per changed machine with its latest values.
 */
@Service
public class MachinePushService implements MachineChangeListener {

	static final long FLUSH_DELAY_MS = 250;

	private final PushHandler handler;
	private final ScheduledExecutorService scheduler = Executors.newSingleThreadScheduledExecutor(r -> {
		Thread t = new Thread(r, "dtps-push-flush");
		t.setDaemon(true);
		return t;
	});
	private final Set<MonitoringMachine> dirty = new LinkedHashSet<>();
	private boolean flushScheduled;

	public MachinePushService(PushHandler handler) {
		this.handler = handler;
	}

	@Override
	public void onMachineChanged(MonitoringMachine machine, boolean stateChanged) {
		if (stateChanged) {
			synchronized (this) {
				dirty.remove(machine); // this message carries the latest values anyway
			}
			handler.broadcast("machine", machine);
			return;
		}
		synchronized (this) {
			dirty.add(machine);
			if (!flushScheduled) {
				flushScheduled = true;
				scheduler.schedule(this::flush, FLUSH_DELAY_MS, TimeUnit.MILLISECONDS);
			}
		}
	}

	private void flush() {
		List<MonitoringMachine> toSend;
		synchronized (this) {
			toSend = new ArrayList<>(dirty);
			dirty.clear();
			flushScheduled = false;
		}
		for (MonitoringMachine m : toSend) {
			handler.broadcast("machine", m);
		}
	}

	@PreDestroy
	public void stop() {
		scheduler.shutdownNow();
	}
}
