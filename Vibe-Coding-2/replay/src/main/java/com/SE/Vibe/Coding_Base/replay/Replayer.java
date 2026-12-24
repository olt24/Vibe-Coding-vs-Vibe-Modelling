package com.SE.Vibe.Coding_Base.replay;

/**
 * Publishes a recording with its spacing. Every due time is counted from one
 * start, so that a delay is made up and does not push later messages back.
 */
class Replayer {

	private final Ticker ticker;
	private final Publisher publisher;

	Replayer(Ticker ticker, Publisher publisher) {
		this.ticker = ticker;
		this.publisher = publisher;
	}

	void replay(Recording recording, long passes) throws ReplayException, InterruptedException {
		long start = ticker.nanoTime();
		// A pass begins the first line's gap after the last message of the one before.
		long period = recording.messages().get(recording.messages().size() - 1).offsetNanos()
				+ recording.firstGapNanos();
		for (long pass = 0; pass < passes; pass++) {
			long passStart = start + pass * period;
			for (Recording.Message message : recording.messages()) {
				ticker.sleepUntil(passStart + message.offsetNanos());
				publisher.publish(message.topic(), message.payload());
			}
		}
	}
}
