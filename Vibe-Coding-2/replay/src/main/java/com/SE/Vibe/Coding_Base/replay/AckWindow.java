package com.SE.Vibe.Coding_Base.replay;

import java.time.Duration;
import java.util.concurrent.Semaphore;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicLong;

/**
 * Limits how many published messages may be unacknowledged. After the first
 * failure every wait ends with that failure.
 */
class AckWindow {

	private static final long CHECK_MILLIS = 100;

	private final int size;
	private final Semaphore free;
	private final AtomicLong acknowledgements = new AtomicLong();
	private volatile String failure;

	AckWindow(int size) {
		this.size = size;
		this.free = new Semaphore(size);
	}

	/** Takes a place for one message, waiting while the window is full. */
	void take() throws ReplayException, InterruptedException {
		do {
			check();
		} while (!free.tryAcquire(CHECK_MILLIS, TimeUnit.MILLISECONDS));
		check();
	}

	/** Frees the place of an acknowledged message. */
	void acknowledged() {
		acknowledgements.incrementAndGet();
		free.release();
	}

	/** @return how many messages have been acknowledged so far */
	long acknowledgements() {
		return acknowledgements.get();
	}

	synchronized void fail(String reason) {
		if (failure == null) {
			failure = reason;
		}
	}

	/** Waits until every message has been acknowledged. */
	void awaitAll(Duration patience) throws ReplayException, InterruptedException {
		long deadline = System.nanoTime() + patience.toNanos();
		while (!free.tryAcquire(size, CHECK_MILLIS, TimeUnit.MILLISECONDS)) {
			check();
			if (System.nanoTime() - deadline > 0) {
				throw new ReplayException((size - free.availablePermits())
						+ " messages were not acknowledged within " + patience.toMillis() + " ms");
			}
		}
		free.release(size);
		check();
	}

	private void check() throws ReplayException {
		String reason = failure;
		if (reason != null) {
			throw new ReplayException(reason);
		}
	}
}
