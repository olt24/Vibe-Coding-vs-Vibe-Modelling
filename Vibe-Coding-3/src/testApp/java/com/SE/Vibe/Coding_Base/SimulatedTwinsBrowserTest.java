package com.SE.Vibe.Coding_Base;

import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.Map;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.regex.Pattern;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.microsoft.playwright.APIResponse;
import com.microsoft.playwright.Locator;
import com.microsoft.playwright.options.RequestOptions;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.test.annotation.DirtiesContext;

/** MON-2, MON-3 and MON-5 during a run, in a real browser, while live messages keep arriving. */
// The test changes the live twins and stores a run.
@DirtiesContext
class SimulatedTwinsBrowserTest extends BrowserTest {

	/**
	 * Whether the legend names exactly the drawn packages, each with its colour and machine. Read in one
	 * step, as packages move.
	 */
	private static final String LEGEND_MATCHES = "() => {"
			+ " const drawn = [...document.querySelectorAll('app-schematic .package')];"
			+ " const listed = [...document.querySelectorAll('app-schematic .legend li')];"
			+ " return drawn.length > 0 && drawn.length === listed.length && drawn.every((tag, i) =>"
			+ "   listed[i].dataset.package === tag.dataset.package"
			+ "   && listed[i].textContent.trim() === 'Package ' + tag.dataset.package + ' · ' + tag.dataset.colour"
			+ "      + ' · ' + tag.dataset.machine"
			+ "   && tag.querySelector('text').textContent.trim() === tag.dataset.package); }";

	@Autowired
	private MessageProcessor processor;

	@Test
	void theViewShowsTheSimulatedTwinsDuringARunAndTheCurrentLiveTwinsAfterIt() throws InterruptedException {
		process("ConveyorBelt01", "isExecuting", "true");
		page.navigate(origin() + "/");
		Locator heading = page.locator("app-monitoring h1");
		assertThat(heading).hasText("Live twins");
		assertThat(card(Machine.CONVEYOR_BELT_01).locator(".state")).hasText("RUNNING");
		assertThat(page.locator("app-schematic .package")).hasCount(0);
		assertThat(page.locator("app-schematic .legend")).hasCount(0);
		page.evaluate("() => { window.notReloaded = true; }");

		// From now on the high bay reports a new position twenty times a second.
		AtomicInteger position = new AtomicInteger();
		ScheduledExecutorService line = Executors.newSingleThreadScheduledExecutor();
		line.scheduleAtFixedRate(() -> highBayAt(position.incrementAndGet()), 0, 50, TimeUnit.MILLISECONDS);
		String runId;
		try {
			assertThat(card(Machine.HIGH_BAY_01)).containsText(Pattern.compile("[1-9]\\d* counts"));

			// 150 simulated minutes at speed 60 take two and a half minutes, far longer than this test.
			runId = start();

			assertThat(heading).hasText("Simulated twins");
			assertThat(page.locator("app-monitoring header.simulated")).containsText("Run " + runId);
			assertThat(card(Machine.HIGH_BAY_01)).containsText("Model state");
			assertThat(card(Machine.HIGH_BAY_01)).not().containsText("counts");
			// The live conveyor is still running; the simulated one has not started.
			assertThat(card(Machine.CONVEYOR_BELT_01)).containsText("WaitingIncoming");

			// A drawn package and its legend entry.
			assertThat(page.locator("app-schematic .package[data-package='0']")).hasCount(1);
			assertThat(page.locator("app-schematic .legend li[data-package='0']")).containsText(
					Pattern.compile("Package 0 · (RED|BLUE|WHITE) · [A-Za-z]+0[12]"));
			page.waitForFunction(LEGEND_MATCHES);
			// It moves on from where it was created.
			assertThat(page.locator("app-schematic .package[data-package='0']"))
					.not().hasAttribute("data-machine", "SortingLine01");
			page.waitForFunction(LEGEND_MATCHES);
			assertThat(card(Machine.SORTING_LINE_01).locator("figcaption"))
					.hasText(Pattern.compile("Running in \\d+ of the last [1-9]\\d* samples"));

			// The details: overload and counter, and the live values said to be live.
			card(Machine.VACUUM_GRIPPER_01).locator("h2").click();
			Locator dialog = page.locator("mat-dialog-container");
			assertThat(dialog.locator(".state-line")).containsText("Simulated state");
			// The gripper has received a package, so it has heated up.
			assertThat(dialog.locator("[data-field=overload]")).hasText(Pattern.compile("^[1-9]\\d* %$"));
			assertThat(dialog.locator("[data-field=overheating-counter]")).hasText(Pattern.compile("^\\d+$"));
			assertThat(dialog.locator("[data-field=state-name]")).not().isEmpty();
			assertThat(dialog.locator("caption")).hasText("Live values of the real line, not simulated");
			assertThat(dialog.locator("tbody tr")).hasCount(3);
		}
		finally {
			line.shutdown();
			assertTrue(line.awaitTermination(5, TimeUnit.SECONDS));
		}
		int last = position.get();

		APIResponse stopped = page.request().post(origin() + "/api/simulation/stop");
		assertEquals(200, stopped.status(), stopped.text());

		// The open details return to the live twin by themselves.
		Locator dialog = page.locator("mat-dialog-container");
		assertThat(dialog.locator(".simulated")).hasCount(0);
		assertThat(dialog.locator("[data-field=overload]")).hasCount(0);
		assertThat(dialog.locator("caption")).hasText("Live values");
		page.keyboard().press("Escape");
		assertThat(dialog).hasCount(0);

		assertThat(heading).hasText("Live twins");
		// The values as they are now, those that arrived during the run included.
		assertThat(card(Machine.HIGH_BAY_01)).containsText(Pattern.compile("Horizontal\\s*" + last + " counts"));
		assertThat(card(Machine.CONVEYOR_BELT_01).locator(".state")).hasText("RUNNING");
		assertThat(page.locator("app-schematic .node[data-machine=ConveyorBelt01]"))
				.hasAttribute("data-state", "RUNNING");
		assertThat(page.locator("app-schematic .package")).hasCount(0);
		assertThat(page.locator("app-schematic .legend")).hasCount(0);
		assertEquals(true, page.evaluate("() => window.notReloaded === true"), "the page was reloaded");
		assertNothingWentWrong();
	}

	/** Starts a run through the API and returns its ID. */
	private String start() {
		StringBuilder multipliers = new StringBuilder();
		for (Machine machine : Machine.values()) {
			multipliers.append(multipliers.length() == 0 ? "" : ",").append('"').append(machine.machineName())
					.append("\":1.0");
		}
		String body = "{\"simulationDays\":0,\"simulationHours\":2,\"simulationMinutes\":30,\"speedMultiplier\":60,"
				+ "\"packageGenerationInterval\":1.0,\"machinePowerMultipliers\":{" + multipliers + "}}";
		APIResponse response = page.request().post(origin() + "/api/simulation/start",
				RequestOptions.create().setHeader("Content-Type", "application/json").setData(body));
		assertEquals(201, response.status(), response.text());
		return response.text().replaceAll("\\D", "");
	}

	private Locator card(Machine machine) {
		return page.locator("app-machine-card").nth(machine.ordinal());
	}

	private void highBayAt(int position) {
		process("HighBay01", "highbaySensHorizontalEncoderCounter", Integer.toString(position));
	}

	private void process(String machine, String signal, String value) {
		Map<String, String> types = Map.of("ConveyorBelt01", "ConveyorBelt", "HighBay01", "HighBay");
		processor.process(
				"PLC/Island 1/" + types.get(machine) + "/" + machine + "/measurements/internal/" + signal,
				("{\"value\": " + value + "}").getBytes(StandardCharsets.UTF_8), Instant.now());
	}
}
