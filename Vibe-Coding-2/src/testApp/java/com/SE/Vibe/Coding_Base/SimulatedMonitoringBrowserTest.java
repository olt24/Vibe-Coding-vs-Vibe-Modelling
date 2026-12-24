package com.SE.Vibe.Coding_Base;

import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;

import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import com.microsoft.playwright.APIResponse;
import com.microsoft.playwright.Locator;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.options.AriaRole;
import com.microsoft.playwright.options.BoundingBox;
import com.microsoft.playwright.options.RequestOptions;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;

/** The monitoring view while a simulation runs and the line keeps sending messages. */
class SimulatedMonitoringBrowserTest extends BrowserTest {

	/**
	 * 150 simulated minutes at real time. In the first five seconds the first
	 * package is in the simulated sorting line, which is then the one machine running.
	 */
	private static final String RUN = """
			{"simulationDays": 0, "simulationHours": 2, "simulationMinutes": 30, "speedMultiplier": 1,
			 "packageGenerationInterval": 1.0, "machinePowerMultipliers": {"SortingLine01": 1.0,
			 "VacuumGripper02": 1.0, "ConveyorBelt01": 1.0, "VacuumGripper01": 1.0, "MultiProcessing01": 1.0,
			 "HighBay01": 1.0}}""";

	@Autowired
	private MessageProcessor processor;

	@Test
	void showsTheSimulatedTwinsDuringARunAndTheCurrentLiveTwinsAfterIt() {
		// In the live line the conveyor belt runs and the sorting line does not.
		send("ConveyorBelt01", "isExecuting", "true");
		page.navigate("/");
		assertThat(label()).containsText("Showing live twins");
		assertThat(state("ConveyorBelt01")).hasText("RUNNING");
		assertThat(page.locator("app-line-schematic .legend")).hasCount(0);
		page.evaluate("() => window.shownElements = [...document.querySelectorAll('app-machine-card, .node')]");

		APIResponse started = page.request().post("/api/simulation/start",
				RequestOptions.create().setHeader("Content-Type", "application/json").setData(RUN));
		Assertions.assertEquals(201, started.status(), started.text());

		assertThat(label()).containsText("Showing simulated twins of run 1");
		assertThat(state("SortingLine01")).hasText("RUNNING");
		assertThat(state("ConveyorBelt01")).hasText("IDLE");
		assertThat(node("SortingLine01")).hasAttribute("data-state", "RUNNING");
		assertThat(node("ConveyorBelt01")).hasAttribute("data-state", "IDLE");
		assertThat(card("SortingLine01")).containsText("State nameRunning");
		assertThat(card("ConveyorBelt01")).containsText("State nameWaitingIncoming");
		assertThat(card("ConveyorBelt01")).not().containsText("Conveyor running");

		// The first package, drawn and named in the same colour at the same machine.
		Locator marker = page.locator("app-line-schematic .package[data-package='0']");
		Locator entry = page.locator("app-line-schematic .legend li[data-package='0']");
		assertThat(marker).hasAttribute("data-machine", "SortingLine01");
		String colour = marker.getAttribute("data-colour");
		assertThat(marker).hasText("0");
		assertThat(entry).hasText("Package 0 · " + colour + " · SortingLine01");
		assertThat(entry.locator(".swatch")).hasAttribute("data-colour", colour);
		assertThat(card("SortingLine01")).containsText("Package0 (" + colour + ")");
		BoundingBox drawn = marker.boundingBox();
		for (String text : new String[] { ".name", ".state-label" }) {
			BoundingBox covered = node("SortingLine01").locator(text).boundingBox();
			Assertions.assertFalse(overlap(drawn, covered), () -> "the package covers the " + text);
		}

		// Live messages during the run change nothing that is shown.
		send("HighBay01", "highbaySensHorizontalEncoderCounter", "777");
		// Two samples of each: those of the simulated twins, whatever the live ones do.
		page.waitForFunction("() => { const bars = name => [...document.querySelectorAll('app-machine-card')]"
				+ ".find(c => c.querySelector('h2').textContent.trim() === name)"
				+ ".querySelector('.js-plotly-plot')?.data[0].y ?? [];"
				+ " return bars('SortingLine01').filter(v => v === 1).length >= 2"
				+ " && bars('ConveyorBelt01').length >= 2 && bars('ConveyorBelt01').every(v => v === 0); }");
		assertThat(card("HighBay01")).not().containsText("777");

		card("SortingLine01").getByRole(AriaRole.BUTTON).click();
		Locator dialog = page.getByRole(AriaRole.DIALOG);
		assertThat(dialog.locator(".source")).hasText("Simulated twin of run 1");
		assertThat(dialog.locator("dl.simulation div")).hasText(new Pattern[] {
				Pattern.compile("^State name\\w+$"),
				Pattern.compile("^Held package(none|\\d+ \\((RED|BLUE|WHITE)\\))$"),
				Pattern.compile("^Overload\\d+ %$"),
				Pattern.compile("^Overheating counter0$") });
		Assertions.assertTrue(overload(dialog) <= 100);
		assertThat(dialog.locator("h3")).hasText("Live values");
		assertThat(dialog.locator("dl.attributes div"))
				.hasText(new String[] { "conveyorRunningfalse", "colorPresentnone", "ejectedToBranchnone" });
		send("SortingLine01", "command", "\"<Color.RED: 1>\"");
		assertThat(dialog.locator("dl.attributes div").nth(1)).hasText("colorPresentRED");

		// The run is stopped while the dialog is open.
		Assertions.assertEquals(200, page.request().post("/api/simulation/stop").status());

		assertThat(dialog.locator(".source")).hasText("Live twin");
		assertThat(dialog.locator("dl.simulation")).hasCount(0);
		assertThat(dialog).not().containsText("Overload");
		page.keyboard().press("Escape");

		assertThat(label()).containsText("Showing live twins");
		assertThat(state("ConveyorBelt01")).hasText("RUNNING");
		assertThat(state("SortingLine01")).hasText("IDLE");
		assertThat(node("ConveyorBelt01")).hasAttribute("data-state", "RUNNING");
		assertThat(card("SortingLine01")).containsText("Colour presentRED");
		assertThat(card("HighBay01")).containsText("777 counts");
		assertThat(page.locator("app-line-schematic .package")).hasCount(0);
		assertThat(page.locator("app-line-schematic .legend")).hasCount(0);
		Assertions.assertEquals(Boolean.TRUE, page.evaluate("() => { const now = "
				+ "[...document.querySelectorAll('app-machine-card, .node')]; return now.length === 12"
				+ " && now.every((element, i) => element === window.shownElements[i]); }"),
				"the same cards and nodes throughout");
		Assertions.assertTrue(pageErrors.isEmpty(), () -> "page errors: " + pageErrors);
	}

	private static int overload(Locator dialog) {
		Matcher percent = Pattern.compile("(\\d+) %").matcher(dialog.locator("dl.simulation div").nth(2).innerText());
		Assertions.assertTrue(percent.find());
		return Integer.parseInt(percent.group(1));
	}

	private static boolean overlap(BoundingBox a, BoundingBox b) {
		return a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
	}

	private Locator label() {
		return page.locator("app-monitoring .source");
	}

	private Locator card(String machine) {
		return page.locator("app-machine-card").filter(new Locator.FilterOptions().setHas(
				page.getByRole(AriaRole.HEADING, new Page.GetByRoleOptions().setName(machine).setExact(true))));
	}

	private Locator state(String machine) {
		return card(machine).locator(".state-text");
	}

	private Locator node(String machine) {
		return page.locator("app-line-schematic .node[data-machine='" + machine + "']");
	}

	private void send(String machine, String signal, String value) {
		processor.process("PLC/Island 1/Type/" + machine + "/measurements/internal/" + signal,
				("{\"value\": " + value + "}").getBytes(StandardCharsets.UTF_8), Instant.now());
	}
}
