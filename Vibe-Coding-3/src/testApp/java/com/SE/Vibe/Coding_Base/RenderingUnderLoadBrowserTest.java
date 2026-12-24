package com.SE.Vibe.Coding_Base;

import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.time.Instant;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Locale;
import java.util.concurrent.locks.LockSupport;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.MachineType;
import com.microsoft.playwright.Page;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.test.annotation.DirtiesContext;

/**
 * SRS PER-2 up to what the user sees: five open monitoring views while 500 messages a second arrive.
 *
 * <p>One value tells how old it is: the high bay's horizontal position is fed the time of its own
 * message in milliseconds. Each page notes when it shows which value, by the same clock, so for every
 * change of the high bay the test knows when it, or a later one, appeared in each page. "Appeared"
 * means that the document changed; the browser paints it within a frame.
 */
@DirtiesContext
class RenderingUnderLoadBrowserTest extends BrowserTest {

	private static final int VIEWS = 5;
	private static final int RATE = 500;
	private static final Duration LOAD = Duration.ofSeconds(15);

	/** Marks what is on the page before the load, and notes every value of the high bay's card. */
	private static final String WATCH = "() => {"
			+ " const parts = () => [...document.querySelectorAll("
			+ "   'app-machine-card, app-machine-card .js-plotly-plot, app-schematic .node, app-schematic svg')];"
			+ " const card = [...document.querySelectorAll('app-machine-card')]"
			+ "   .find(c => c.querySelector('h2').textContent === 'HighBay01');"
			+ " const shown = [];"
			// Only new values count: the card also changes when just its activity chart does.
			+ " let last = card.querySelector('dd').textContent.trim();"
			+ " new MutationObserver(() => {"
			+ "   const text = card.querySelector('dd').textContent.trim();"
			+ "   if (text !== last) { last = text; shown.push([parseInt(text, 10), Date.now()]); }"
			+ " }).observe(card, { subtree: true, childList: true, characterData: true });"
			+ " window.load = { shown, before: parts(), parts,"
			+ "   captions: [...document.querySelectorAll('app-machine-card figcaption')].map(c => c.textContent) };"
			+ "}";

	/** Whether the page still consists of the very same cards, charts and schematic as before. */
	private static final String SAME_PARTS = "() => { const now = window.load.parts();"
			+ " return now.length === window.load.before.length"
			+ "   && now.every((part, i) => part === window.load.before[i] && part.isConnected); }";

	@Autowired
	private MessageProcessor processor;

	@Test
	void fiveViewsKeepUpWith500MessagesASecondAndUpdateInPlace() throws InterruptedException {
		List<Page> pages = new ArrayList<>(List.of(page));
		for (int i = 1; i < VIEWS; i++) {
			pages.add(openWatchedPage());
		}
		for (Page view : pages) {
			view.navigate(origin() + "/");
			assertThat(view.locator("app-machine-card .js-plotly-plot")).hasCount(6);
			assertThat(view.locator("app-schematic .node")).hasCount(6);
			view.evaluate(WATCH);
			// 6 cards, 6 charts, 6 schematic machines and the picture itself.
			assertEquals(19, view.evaluate("() => window.load.before.length"));
		}

		List<Long> highBayTimes = new ArrayList<>();
		long messages = feed(highBayTimes);
		double rate = messages / (double) LOAD.toSeconds();
		assertTrue(rate >= RATE * 0.98, "only " + rate + " messages per second were fed");
		long loadEnd = System.currentTimeMillis();
		Thread.sleep(2_000);

		List<String> failures = new ArrayList<>();
		for (int number = 0; number < pages.size(); number++) {
			Page view = pages.get(number);
			@SuppressWarnings("unchecked")
			List<List<Number>> shown = (List<List<Number>>) view.evaluate("() => window.load.shown");
			long[] latencies = latencies(highBayTimes, shown);
			long inTime = Arrays.stream(latencies).filter(millis -> millis <= 1_000).count();
			double share = inTime / (double) latencies.length;
			long longestGap = longestGap(shown, highBayTimes.get(0), loadEnd);
			Arrays.sort(latencies);
			String result = String.format(Locale.ROOT, "view %d: %d high bay changes, shown %d times; median %d ms, "
					+ "95th percentile %d ms, maximum %d ms, within 1 s %.2f %%, longest pause %d ms", number + 1,
					latencies.length, shown.size(), latencies[latencies.length / 2],
					latencies[(int) (latencies.length * 0.95)], latencies[latencies.length - 1], share * 100,
					longestGap);
			System.out.println(result);
			if (share < 0.95 || longestGap > 1_000) {
				failures.add(result);
			}
			assertEquals(true, view.evaluate(SAME_PARTS), "view " + (number + 1) + " created parts anew");
			assertEquals(true, view.evaluate("() => [...document.querySelectorAll('app-machine-card figcaption')]"
					+ ".every((c, i) => c.textContent !== window.load.captions[i])"),
					"view " + (number + 1) + ": the activity of every machine should have changed");
			// The last value fed is the one left on the screen.
			assertEquals(highBayTimes.get(highBayTimes.size() - 1),
					shown.get(shown.size() - 1).get(0).longValue());
		}
		assertEquals(List.of(), failures);
		assertNothingWentWrong();
	}

	/**
	 * Feeds all six machines in turn at the rate; every message changes its machine. Returns how many
	 * messages were fed and notes the values given to the high bay.
	 */
	private long feed(List<Long> highBayTimes) {
		long start = System.nanoTime();
		long interval = Duration.ofSeconds(1).toNanos() / RATE;
		long sent = 0;
		int[] counts = new int[Machine.values().length];
		while (System.nanoTime() - start < LOAD.toNanos()) {
			long wait;
			while ((wait = start + sent * interval - System.nanoTime()) > 0) {
				LockSupport.parkNanos(wait);
			}
			Machine machine = Machine.values()[(int) (sent % counts.length)];
			int number = ++counts[machine.ordinal()];
			if (machine.type() == MachineType.VACUUM_GRIPPER) {
				process(machine, "vacuumSensVerticalEncoderCounter", Long.toString(15L * number));
			}
			else if (machine.type() == MachineType.HIGH_BAY) {
				long previous = highBayTimes.isEmpty() ? 0 : highBayTimes.get(highBayTimes.size() - 1);
				long time = Math.max(System.currentTimeMillis(), previous + 1);
				highBayTimes.add(time);
				process(machine, "highbaySensHorizontalEncoderCounter", Long.toString(time));
			}
			else {
				process(machine, "isExecuting", Boolean.toString(number % 2 == 1));
			}
			sent++;
		}
		return sent;
	}

	private void process(Machine machine, String signal, String value) {
		processor.process("PLC/Island 1/Station/" + machine.machineName() + "/measurements/internal/" + signal,
				("{\"value\": " + value + "}").getBytes(StandardCharsets.UTF_8), Instant.now());
	}

	/** For each change, the time until the page showed it or a later one. */
	private static long[] latencies(List<Long> changes, List<List<Number>> shown) {
		long[] latencies = new long[changes.size()];
		Arrays.fill(latencies, Long.MAX_VALUE);
		int next = 0;
		for (List<Number> render : shown) {
			while (next < changes.size() && changes.get(next) <= render.get(0).longValue()) {
				latencies[next] = render.get(1).longValue() - changes.get(next);
				next++;
			}
		}
		return latencies;
	}

	/** The longest time without a new value, from the first change to the end of the load. */
	private static long longestGap(List<List<Number>> shown, long from, long to) {
		long longest = 0;
		long previous = from;
		for (List<Number> render : shown) {
			long at = render.get(1).longValue();
			if (at > to) {
				break;
			}
			longest = Math.max(longest, at - previous);
			previous = at;
		}
		return Math.max(longest, to - previous);
	}
}
