package com.SE.Vibe.Coding_Base;

import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertEquals;

import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.regex.Pattern;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import com.microsoft.playwright.ElementHandle;
import com.microsoft.playwright.Locator;
import com.microsoft.playwright.assertions.LocatorAssertions;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.test.annotation.DirtiesContext;

/** MON-1 and MON-4: processed messages change the open view without a reload. */
// This test changes the twins.
@DirtiesContext
class MonitoringBrowserTest extends BrowserTest {

	@Autowired
	private MessageProcessor processor;

	@Test
	void aProcessedMessageChangesItsCardAndChartWithoutAReload() {
		page.navigate(origin() + "/");
		Locator belt = page.locator("app-machine-card").nth(2);
		assertThat(belt.locator("h2")).hasText("ConveyorBelt01");
		assertThat(belt.locator(".state")).hasText("IDLE");
		assertThat(belt.locator(".js-plotly-plot")).hasCount(1);
		assertThat(belt.locator("figcaption")).containsText("Running in 0 of the last");
		// Lost by any reload, as is the identity of the card element.
		page.evaluate("() => { window.notReloaded = true; }");
		ElementHandle cardBefore = belt.elementHandle();

		process("ConveyorBelt01", "isExecuting", "true");

		// Within a second of the message's arrival.
		assertThat(belt.locator(".state"))
				.hasText("RUNNING", new LocatorAssertions.HasTextOptions().setTimeout(1_000));
		assertThat(belt).containsText("running");
		assertThat(belt.locator("figcaption")).hasText(Pattern.compile("Running in [1-9]\\d* of the last \\d+ samples"));
		assertThat(belt.locator(".js-plotly-plot .point path").last()).isAttached();

		process("VacuumGripper02", "vacuumSensRotEncoderCounter", "2690");
		// (2690 / 61.2 * 360) mod 360 = 343.53 degrees, shown with one decimal.
		assertThat(page.locator("app-machine-card").nth(1)).containsText("343.5°");

		assertEquals(true, page.evaluate("() => window.notReloaded === true"), "the page was reloaded");
		assertEquals(true, page.evaluate("card => card.isConnected", cardBefore), "the card was re-created");
		assertEquals(1, webSockets.size(), "reconnected: " + webSockets);
		assertNothingWentWrong();
	}

	private void process(String machine, String signal, String value) {
		processor.process("PLC/Island 1/Station/" + machine + "/measurements/internal/" + signal,
				("{\"value\": " + value + "}").getBytes(StandardCharsets.UTF_8), Instant.now());
	}
}
