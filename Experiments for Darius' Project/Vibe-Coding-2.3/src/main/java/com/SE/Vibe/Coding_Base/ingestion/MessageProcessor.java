package com.SE.Vibe.Coding_Base.ingestion;

import com.SE.Vibe.Coding_Base.monitoring.MachineChangeListener;
import com.SE.Vibe.Coding_Base.monitoring.MachineRegistry;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringMachine;
import com.SE.Vibe.Coding_Base.monitoring.MachineState;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringMachineRepository;
import com.SE.Vibe.Coding_Base.monitoring.StateChangeListener;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/**
 * Turns one MQTT message into a machine update. Used by the ingest thread; replayed and
 * live messages are treated alike (ING-7).
 */
@Service
public class MessageProcessor {

	public enum Outcome {
		/** Topic rules or registry say ignore. */
		IGNORED,
		/** Logged, changed nothing, does not count. */
		INVALID,
		/** Counts (I-2). */
		ACCEPTED
	}

	private static final Logger LOG = LoggerFactory.getLogger(MessageProcessor.class);

	private final MachineRegistry registry;
	private final MonitoringMachineRepository repository;
	private final List<AcceptedMessageListener> listeners;
	private final List<StateChangeListener> stateListeners;
	private final List<MachineChangeListener> changeListeners;

	@Autowired
	public MessageProcessor(MachineRegistry registry, MonitoringMachineRepository repository,
			ObjectProvider<AcceptedMessageListener> listeners, ObjectProvider<StateChangeListener> stateListeners,
			ObjectProvider<MachineChangeListener> changeListeners) {
		this(registry, repository, listeners.orderedStream().toList(), stateListeners.orderedStream().toList(),
				changeListeners.orderedStream().toList());
	}

	public MessageProcessor(MachineRegistry registry, MonitoringMachineRepository repository,
			List<AcceptedMessageListener> listeners) {
		this(registry, repository, listeners, List.of(), List.of());
	}

	public MessageProcessor(MachineRegistry registry, MonitoringMachineRepository repository,
			List<AcceptedMessageListener> listeners, List<StateChangeListener> stateListeners) {
		this(registry, repository, listeners, stateListeners, List.of());
	}

	public MessageProcessor(MachineRegistry registry, MonitoringMachineRepository repository,
			List<AcceptedMessageListener> listeners, List<StateChangeListener> stateListeners,
			List<MachineChangeListener> changeListeners) {
		this.registry = registry;
		this.repository = repository;
		this.listeners = List.copyOf(listeners);
		this.stateListeners = List.copyOf(stateListeners);
		this.changeListeners = List.copyOf(changeListeners);
	}

	/** Processes one message; never throws. */
	public Outcome process(String topic, byte[] payload) {
		try {
			return doProcess(topic, payload);
		} catch (RuntimeException e) {
			LOG.warn("Message on {} could not be processed: {}", topic, e.toString());
			return Outcome.INVALID;
		}
	}

	private Outcome doProcess(String topic, byte[] payload) {
		Optional<TopicParser.ParsedTopic> parsed = TopicParser.parse(topic);
		if (parsed.isEmpty()) {
			LOG.debug("Ignored topic {}", topic);
			return Outcome.IGNORED;
		}
		Optional<MonitoringMachine> found = registry.findByMqttTopic(parsed.get().machinePrefix());
		if (found.isEmpty()) {
			LOG.debug("Ignored message for unregistered machine {}", topic);
			return Outcome.IGNORED;
		}
		MonitoringMachine machine = found.get();
		String signal = parsed.get().signal();

		PayloadParser.Result result = PayloadParser.parse(payload);
		if (result.problem() == PayloadParser.Problem.TOO_LARGE) {
			LOG.warn("Dropped payload over {} bytes on {}", PayloadParser.MAX_BYTES, topic);
			return Outcome.INVALID;
		}
		boolean isExecuting = signal.equals("isExecuting");
		Map<String, Object> before = snapshot(machine);
		MachineState stateBefore = machine.getState();
		if (!result.ok()) {
			if (isExecuting) {
				LOG.warn("Unreadable isExecuting payload on {} ({}): machine goes to ERROR", topic, result.problem());
				SignalRules.applyInvalidIsExecuting(machine);
				return finish(machine, signal, before, stateBefore);
			}
			LOG.warn("Invalid payload on {} ({}), message ignored", topic, result.problem());
			return Outcome.INVALID;
		}
		try {
			SignalRules.apply(machine, signal, result.value());
		} catch (InvalidValueException e) {
			if (isExecuting) {
				LOG.warn("Invalid isExecuting value on {}: machine goes to ERROR", topic);
				SignalRules.applyInvalidIsExecuting(machine);
				return finish(machine, signal, before, stateBefore);
			}
			LOG.warn("Invalid value on {}: {}", topic, e.getMessage());
			return Outcome.INVALID;
		}
		return finish(machine, signal, before, stateBefore);
	}

	private Outcome finish(MonitoringMachine machine, String signal, Map<String, Object> before,
			MachineState stateBefore) {
		boolean changed = !snapshot(machine).equals(before);
		boolean stateChanged = machine.getState() != stateBefore;
		if (changed) {
			repository.update(machine);
			for (MachineChangeListener l : changeListeners) {
				try {
					l.onMachineChanged(machine, stateChanged);
				} catch (RuntimeException e) {
					LOG.warn("Change listener {} failed: {}", l.getClass().getSimpleName(), e.toString());
				}
			}
		}
		if (stateChanged) {
			for (StateChangeListener l : stateListeners) {
				try {
					l.onStateChanged(machine);
				} catch (RuntimeException e) {
					LOG.warn("State listener {} failed: {}", l.getClass().getSimpleName(), e.toString());
				}
			}
		}
		for (AcceptedMessageListener l : listeners) {
			try {
				l.onAccepted(machine, signal);
			} catch (RuntimeException e) {
				LOG.warn("Listener {} failed: {}", l.getClass().getSimpleName(), e.toString());
			}
		}
		return Outcome.ACCEPTED;
	}

	private static Map<String, Object> snapshot(MonitoringMachine m) {
		Map<String, Object> s = new java.util.HashMap<>(m.commonColumns());
		s.putAll(m.typeColumns());
		return s;
	}
}
