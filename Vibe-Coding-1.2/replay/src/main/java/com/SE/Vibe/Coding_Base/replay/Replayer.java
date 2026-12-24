package com.SE.Vibe.Coding_Base.replay;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * Publishes a recording with its recorded order and spacing. Every message is due at a fixed start time
 * plus its recorded offset, so that small delays do not add up. Only a lost connection moves the start:
 * otherwise everything that fell due during an outage would be sent in one burst, without its spacing.
 */
public final class Replayer {

	private static final Logger log = LoggerFactory.getLogger(Replayer.class);

	private final Recording recording;
	private final MessageSink sink;
	private final ReplayClock clock;

	public Replayer(Recording recording, MessageSink sink, ReplayClock clock) {
		this.recording = recording;
		this.sink = sink;
		this.clock = clock;
	}

	/** Publishes the recording this many times, then waits until all of it has been acknowledged. */
	public void run(long repetitions) throws Exception {
		long passStart = clock.nanoTime();
		for (long pass = 1; pass <= repetitions; pass++) {
			for (Recording.Message message : recording.messages()) {
				clock.sleepUntil(passStart + message.offsetNanos());
				passStart += sink.send(message.topic(), message.payload());
			}
			log.info("Published pass {} of {}", pass, repetitions);
			passStart += recording.passPeriodNanos();
		}
		sink.awaitDelivery();
	}
}
