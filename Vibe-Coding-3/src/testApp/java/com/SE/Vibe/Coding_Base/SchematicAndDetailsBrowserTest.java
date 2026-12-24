package com.SE.Vibe.Coding_Base;

import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertEquals;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.microsoft.playwright.Locator;
import com.microsoft.playwright.assertions.LocatorAssertions;
import com.microsoft.playwright.options.AriaRole;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.test.annotation.DirtiesContext;

/** MON-2 and MON-3 for live data, in a real browser. */
// One test changes the twins.
@DirtiesContext
class SchematicAndDetailsBrowserTest extends BrowserTest {

	private static final String GREY = "rgb(97, 97, 97)";
	private static final String GREEN = "rgb(46, 125, 50)";

	@Autowired
	private MessageProcessor processor;

	@Test
	void aProcessedIsExecutingTurnsTheSchematicGreenAndUpdatesTheOpenDetails() {
		page.navigate(origin() + "/");
		Locator node = page.locator("app-schematic .node[data-machine=ConveyorBelt01]");
		assertThat(node.locator("rect")).hasCSS("fill", GREY);
		assertThat(node).containsText("IDLE");
		assertThat(page.locator("app-schematic .node")).hasCount(6);
		assertThat(page.locator("app-schematic .edge")).hasCount(6);

		// A click on the card, not on its button.
		page.locator("app-machine-card h2").nth(2).click();
		Locator dialog = page.locator("mat-dialog-container");
		assertThat(dialog.locator("h2")).hasText("ConveyorBelt01");
		assertThat(dialog.locator(".state")).hasText("IDLE");
		assertThat(row(dialog, "conveyorRunning")).hasText("false");
		page.evaluate("() => { window.notReloaded = true; }");

		process("ConveyorBelt01", "isExecuting", "true");

		LocatorAssertions.HasCSSOptions withinASecond = new LocatorAssertions.HasCSSOptions().setTimeout(1_000);
		assertThat(node.locator("rect")).hasCSS("fill", GREEN, withinASecond);
		assertThat(node).containsText("RUNNING");
		assertThat(dialog.locator(".state")).hasText("RUNNING");
		assertThat(row(dialog, "conveyorRunning")).hasText("true");
		assertThat(page.locator("app-machine-card .state").nth(2)).hasText("RUNNING");
		// The other machines stay grey.
		assertThat(page.locator("app-schematic .node[data-machine=HighBay01] rect")).hasCSS("fill", GREY);

		assertEquals(true, page.evaluate("() => window.notReloaded === true"), "the page was reloaded");
		assertThat(page.locator("mat-dialog-container")).hasCount(1);
		assertNothingWentWrong();
	}

	@Test
	void theDetailsOpenAndCloseWithTheKeyboard() {
		page.navigate(origin() + "/");
		Locator button = page.getByRole(AriaRole.BUTTON,
				new com.microsoft.playwright.Page.GetByRoleOptions().setName("Details of SortingLine01"));
		assertThat(button).isVisible();

		// Tab from the top of the page until the button of the first card has the focus.
		for (int presses = 0; presses < 5 && !isFocused(button); presses++) {
			page.keyboard().press("Tab");
		}
		assertThat(button).isFocused();
		page.keyboard().press("Enter");
		assertThat(page.locator("mat-dialog-container h2")).hasText("SortingLine01");

		page.keyboard().press("Escape");

		assertThat(page.locator("mat-dialog-container")).hasCount(0);
		assertThat(button).isFocused();
		assertNothingWentWrong();
	}

	/** The dialog has its own list of attributes; it must be that of the backend. */
	@Test
	void theDetailsOfEveryMachineNameExactlyTheAttributesOfTheApi() throws IOException {
		page.navigate(origin() + "/");
		assertThat(page.locator("app-machine-card")).hasCount(6);
		JsonNode twins = new ObjectMapper().readTree(page.request().get(origin() + "/api/twins").body());
		assertEquals(6, twins.size());

		for (int i = 0; i < twins.size(); i++) {
			String machine = twins.get(i).get("machineName").asText();
			List<String> attributes = new ArrayList<>();
			twins.get(i).get("attributes").fieldNames().forEachRemaining(attributes::add);

			page.locator("app-machine-card button.details").nth(i).click();
			Locator dialog = page.locator("mat-dialog-container");
			assertThat(dialog.locator("h2")).hasText(machine);
			assertThat(dialog.locator("tbody th")).hasText(attributes.toArray(String[]::new));
			// Every listed attribute has a value: nothing is missing in the data.
			assertEquals(false, dialog.locator("tbody td").allTextContents().stream()
					.anyMatch(value -> value.isBlank() || value.equals("–")), machine);
			page.keyboard().press("Escape");
			assertThat(dialog).hasCount(0);
		}
		assertNothingWentWrong();
	}

	private static Locator row(Locator dialog, String attribute) {
		return dialog.locator("tbody tr", new Locator.LocatorOptions().setHasText(attribute)).locator("td");
	}

	private static boolean isFocused(Locator element) {
		return (Boolean) element.evaluate("e => e === document.activeElement");
	}

	private void process(String machine, String signal, String value) {
		processor.process("PLC/Island 1/Station/" + machine + "/measurements/internal/" + signal,
				("{\"value\": " + value + "}").getBytes(StandardCharsets.UTF_8), Instant.now());
	}
}
