package com.SE.Vibe.Coding_Base;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.concurrent.locks.LockSupport;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import com.microsoft.playwright.Browser;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.Playwright;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Timeout;
import org.springframework.boot.builder.SpringApplicationBuilder;
import org.springframework.context.ConfigurableApplicationContext;

/**
 * PER-2 up to the screen: five open monitoring views while 500 messages a second arrive. Three attributes
 * get the running numbers 1, 2, 3 and so on; a view that shows k has shown, or shown something newer
 * than, every change up to k (PLAN.md I-6). Each page notes when it is about to paint each number. The
 * browser and this test run on one computer, so both read the same clock.
 */
@Timeout(120)
class BusyLineAppTest {

	private static final int VIEWS = 5;
	private static final int RATE = 500;
	private static final int SECONDS = 10;
	/** Five kinds of message take turns, so each numbered attribute changes 100 times a second. */
	private static final int NUMBERS = RATE * SECONDS / 5;
	/** The cards' summary lines that show the three running numbers, as the topics name the machines. */
	private static final String[] MACHINES = { "HighBay01", "VacuumGripper01", "VacuumGripper02" };
	private static final String[] SIGNALS = { "highbaySensHorizontalEncoderCounter",
			"vacuumSensVerticalEncoderCounter", "vacuumSensVerticalEncoderCounter" };
	// A gripper's height is round(c * 5 / 75) mm, so 15 k counts are k mm.
	private static final int[] COUNTS_PER_STEP = { 1, 15, 15 };

	/** The elements that have to stay the same ones while their contents change. */
	private static final String KEPT = "app-machine-card, app-line-schematic svg, app-line-schematic .node,"
			+ " app-line-schematic .node rect, app-machine-card .js-plotly-plot,"
			+ " app-machine-card .js-plotly-plot svg.main-svg";

	/** Installed in each page: tags the elements and notes what is on the page at each frame with a change. */
	private static final String WATCH = """
			kept => {
			  const elements = [...document.querySelectorAll(kept)];
			  elements.forEach(element => element.ftdtKept = true);
			  const shown = [[], [], []];
			  const counts = { tagged: elements.length, schematicStates: 0, chartTexts: 0 };
			  const line = (machine, label) => {
			    const card = document.querySelector(`app-machine-card [data-machine="${machine}"]`);
			    const row = [...card.querySelectorAll('.line')].find(r => r.querySelector('dt').textContent === label);
			    return parseInt(row.querySelector('dd').textContent, 10);
			  };
			  const text = selector => document.querySelector(selector).textContent;
			  const node = () => document.querySelector('app-line-schematic .node[data-machine="ConveyorBelt01"]')
			    .getAttribute('data-state');
			  const caption = () => text('app-machine-card:has([data-machine="ConveyorBelt01"]) figcaption');
			  let lastNode = node();
			  let lastCaption = caption();
			  let waiting = false;
			  new MutationObserver(() => {
			    if (waiting) return;
			    waiting = true;
			    // The callback runs just before the frame that shows the changes is painted.
			    requestAnimationFrame(() => {
			      waiting = false;
			      const now = Date.now();
			      [line('HighBay01', 'Horizontal'), line('VacuumGripper01', 'Height'), line('VacuumGripper02', 'Height')]
			        .forEach((value, i) => {
			          const last = shown[i].length ? shown[i][shown[i].length - 1][0] : 0;
			          if (value > last) shown[i].push([value, now]);
			        });
			      if (node() !== lastNode) { lastNode = node(); counts.schematicStates++; }
			      if (caption() !== lastCaption) { lastCaption = caption(); counts.chartTexts++; }
			    });
			  }).observe(document.querySelector('app-monitoring'),
			    { subtree: true, childList: true, characterData: true, attributes: true });
			  window.ftdtShown = shown;
			  window.ftdtCounts = counts;
			}
			""";

	private final long[][] arrivedAt = new long[3][NUMBERS + 1];

	@Test
	void fiveViewsShowAtLeast95PercentOfTheChangesWithinASecondUpdatingInPlace() {
		List<String> browserErrors = new ArrayList<>();
		try (ConfigurableApplicationContext application = new SpringApplicationBuilder(
				VibeCodingBaseApplication.class).run("--server.port=0", "--ftdt.mqtt.enabled=false",
						"--ftdt.db.url=jdbc:h2:mem:busy-" + System.nanoTime());
				Playwright playwright = Playwright.create();
				Browser browser = playwright.chromium().launch()) {
			String url = "http://localhost:" + application.getEnvironment().getProperty("local.server.port") + "/";
			List<Page> views = new ArrayList<>();
			for (int i = 0; i < VIEWS; i++) {
				// A context of its own, like another user's browser; none of them is a hidden tab.
				Page view = browser.newContext().newPage();
				view.onPageError(browserErrors::add);
				view.onConsoleMessage(message -> {
					if ("error".equals(message.type())) {
						browserErrors.add(message.text());
					}
				});
				view.navigate(url);
				view.waitForFunction("() => document.querySelectorAll('app-machine-card .js-plotly-plot').length === 6");
				views.add(view);
			}
			views.forEach(view -> view.evaluate(WATCH, KEPT));

			double fedIn = feed(application.getBean(MessageProcessor.class));

			assertTrue(fedIn < SECONDS + 0.5, "feeding took " + fedIn + " s");
			for (int i = 0; i < VIEWS; i++) {
				judge(i + 1, views.get(i));
			}
			assertEquals(List.of(), browserErrors, "errors in the browser");
		}
	}

	@SuppressWarnings("unchecked")
	private void judge(int number, Page view) {
		view.waitForFunction("last => window.ftdtShown.every(s => s.length && s[s.length - 1][0] === last)",
				NUMBERS);
		List<List<List<Number>>> shown = (List<List<List<Number>>>) view.evaluate("() => window.ftdtShown");

		List<Long> delays = new ArrayList<>();
		for (int counter = 0; counter < 3; counter++) {
			int next = 1;
			for (List<Number> frame : shown.get(counter)) {
				// This value settles its own change and every earlier one it replaced.
				for (; next <= frame.get(0).intValue(); next++) {
					delays.add(frame.get(1).longValue() - arrivedAt[counter][next]);
				}
			}
		}
		assertEquals(3 * NUMBERS, delays.size());
		delays.sort(null);
		double share = delays.stream().filter(delay -> delay <= 1_000).count() / (double) delays.size();
		Map<String, Object> counts = (Map<String, Object>) view.evaluate("() => window.ftdtCounts");
		String figures = String.format(Locale.ROOT, "view %d: %d changes, %.2f %% on the page within 1 s, median"
				+ " %d ms, 95th percentile %d ms, maximum %d ms, %d frames, counts %s", number, delays.size(),
				100 * share, delays.get(delays.size() / 2), delays.get((int) Math.ceil(0.95 * delays.size()) - 1),
				delays.get(delays.size() - 1), shown.get(0).size(), counts);
		System.out.println("BROWSER_LATENCY " + figures);
		assertTrue(share >= 0.95, figures);
		// Not a clock mix-up: nothing is shown before it arrived (a few ms allow for the clocks' grain).
		assertTrue(delays.get(0) >= -5, figures);

		// The load made the schematic change colour and the charts redraw, in the elements that were there.
		assertTrue(((Number) counts.get("schematicStates")).intValue() >= 3, figures);
		assertTrue(((Number) counts.get("chartTexts")).intValue() >= 3, figures);
		int tagged = ((Number) counts.get("tagged")).intValue();
		assertTrue(tagged >= 6 + 1 + 6 + 6 + 6 + 6, "only " + tagged + " elements were tagged");
		assertEquals(List.of(tagged, tagged),
				view.evaluate("kept => { const now = [...document.querySelectorAll(kept)];"
						+ " return [now.length, now.filter(e => e.ftdtKept).length]; }", KEPT),
				"view " + number + ": elements were created again");
	}

	/** Feeds the processor on an absolute timetable and returns the seconds it took. */
	private double feed(MessageProcessor processor) {
		long start = System.nanoTime();
		for (int i = 0; i < RATE * SECONDS; i++) {
			long due = start + i * 1_000_000_000L / RATE;
			for (long left = due - System.nanoTime(); left > 0; left = due - System.nanoTime()) {
				LockSupport.parkNanos(left);
			}
			int kind = i % 5;
			int number = i / 5 + 1;
			if (kind < 3) {
				arrivedAt[kind][number] = System.currentTimeMillis();
				send(processor, MACHINES[kind], SIGNALS[kind], Integer.toString(number * COUNTS_PER_STEP[kind]));
			}
			else if (kind == 3) {
				// Changes state every 1.5 s, which the schematic and the activity chart show.
				send(processor, "ConveyorBelt01", "isExecuting", Boolean.toString(i / 750 % 2 == 0));
			}
			else {
				send(processor, "PunchingMachine01", "punchingMachineActPunch", "true");
			}
		}
		return (System.nanoTime() - start) / 1e9;
	}

	private static void send(MessageProcessor processor, String machine, String signal, String value) {
		processor.process("PLC/Island 1/Station/" + machine + "/measurements/internal/" + signal,
				("{\"value\": " + value + "}").getBytes(StandardCharsets.UTF_8), Instant.now());
	}
}
