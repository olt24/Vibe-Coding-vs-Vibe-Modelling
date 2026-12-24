package com.SE.Vibe.Coding_Base.ingestion;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;
import java.util.stream.Collectors;
import java.util.stream.IntStream;

import org.junit.jupiter.api.Test;

class IngestServiceTests {

	private final List<String> handled = new ArrayList<>();

	@Test
	void handlesMessagesInArrivalOrderOnOneThreadAndSurvivesFailures() throws InterruptedException {
		CountDownLatch done = new CountDownLatch(1);
		List<Thread> threads = new ArrayList<>();
		IngestService service = new IngestService((topic, payload) -> {
			threads.add(Thread.currentThread());
			if (topic.equals("exception")) {
				throw new IllegalStateException("boom");
			}
			if (topic.equals("overflow")) {
				throw new StackOverflowError();
			}
			handled.add(topic);
			if (topic.equals("last")) {
				done.countDown();
			}
		});
		List<String> numbers = IntStream.range(0, 1_000).mapToObj(Integer::toString).collect(Collectors.toList());

		service.submit("exception", new byte[0]);
		service.start();
		service.submit("overflow", new byte[0]);
		numbers.forEach(number -> service.submit(number, new byte[0]));
		service.submit("last", new byte[0]);

		assertTrue(done.await(10, TimeUnit.SECONDS));
		service.stop();
		assertFalse(service.isRunning());
		List<String> expected = new ArrayList<>(numbers);
		expected.add("last");
		assertEquals(expected, handled);
		assertEquals(1, threads.stream().distinct().count());
	}
}
