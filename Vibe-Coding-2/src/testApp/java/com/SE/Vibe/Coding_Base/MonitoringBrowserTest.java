package com.SE.Vibe.Coding_Base;

import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;

import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.microsoft.playwright.Locator;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.assertions.LocatorAssertions;
import com.microsoft.playwright.options.AriaRole;
import com.microsoft.playwright.options.BoundingBox;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;

class MonitoringBrowserTest extends BrowserTest {

	private static final String GREY = "rgb(158, 158, 158)";
	private static final String GREEN = "rgb(46, 125, 50)";

	@Autowired
	private MessageProcessor processor;

	@Test
	void showsSixCardsAndChangesThemWithoutAReload() {
		page.navigate("/");
		assertThat(cards()).hasCount(6);
		assertThat(cards().locator("h2")).hasText(new String[] { "SortingLine01", "VacuumGripper02",
				"ConveyorBelt01", "VacuumGripper01", "MultiProcessing01", "HighBay01" });
		assertThat(page.getByText("Showing live twins")).isVisible();
		assertThat(card("ConveyorBelt01").locator(".state-text")).hasText("IDLE");
		assertThat(card("SortingLine01")).containsText("Colour presentnone");
		// Survives only as long as the page is not loaded again.
		page.evaluate("() => window.sameDocument = true");

		send("ConveyorBelt01", "isExecuting", "true");
		send("SortingLine01", "command", "\"<Color.BLUE: 2>\"");
		send("VacuumGripper01", "vacuumSensRotEncoderCounter", "1782");

		assertThat(card("ConveyorBelt01").locator(".state-text")).hasText("RUNNING");
		assertThat(card("ConveyorBelt01")).containsText("Conveyor runningyes");
		assertThat(card("SortingLine01")).containsText("Colour presentBLUE");
		assertThat(card("VacuumGripper01")).containsText("42.4°");
		assertThat(card("HighBay01").locator(".state-text")).hasText("IDLE");

		// The chart of the running machine gains a bar for each second.
		assertThat(page.locator("app-machine-card .js-plotly-plot")).hasCount(6);
		page.waitForFunction("() => { const plot = [...document.querySelectorAll('app-machine-card')]"
				+ ".find(c => c.querySelector('h2').textContent === 'ConveyorBelt01')"
				+ ".querySelector('.js-plotly-plot'); return plot.data[0].y.filter(v => v === 1).length >= 2; }");
		assertThat(card("HighBay01").locator("figcaption")).containsText("Running in 0 of the last");

		Assertions.assertEquals(Boolean.TRUE, page.evaluate("() => window.sameDocument"));
		Assertions.assertTrue(pageErrors.isEmpty(), () -> "page errors: " + pageErrors);
	}

	@Test
	void saysThatTheConnectionIsLostAndConnectsAgainByItself() {
		// Keeps the page's sockets within reach of the test. A proxy hands the page plain
		// sockets; a subclass would keep Zone.js from delivering their events.
		page.addInitScript("window.sockets = []; window.WebSocket = new Proxy(window.WebSocket, {"
				+ "construct(Real, args) { const socket = new Real(...args); window.sockets.push(socket); return socket; } });");
		page.navigate("/");
		assertThat(cards()).hasCount(6);
		Locator notice = page.getByRole(AriaRole.STATUS);
		assertThat(notice).hasText("");

		// The page sees its connection to the real backend end.
		page.evaluate("() => window.sockets.at(-1).close()");

		assertThat(notice).containsText("Connection to the backend lost");
		assertThat(notice).containsText("may be out of date");
		send("HighBay01", "highbaySensHorizontalEncoderCounter", "777");

		assertThat(notice).hasText("", new LocatorAssertions.HasTextOptions()
				.setTimeout(10_000));
		assertThat(card("HighBay01")).containsText("777 counts");
		assertThat(cards()).hasCount(6);
		Assertions.assertEquals(2, page.evaluate("() => window.sockets.length"));
		Assertions.assertTrue(pageErrors.isEmpty(), () -> "page errors: " + pageErrors);
	}

	@Test
	void turnsTheSchematicNodeGreenWhileOpenDetailsUpdate() {
		page.navigate("/");
		assertThat(page.locator("app-line-schematic .node")).hasCount(6);
		assertThat(node("ConveyorBelt01")).hasCSS("fill", GREY);
		// A click anywhere on the card, here on its chart.
		clickChartOf("ConveyorBelt01");
		Locator dialog = page.getByRole(AriaRole.DIALOG);
		assertThat(dialog.locator("h2")).hasText("ConveyorBelt01");
		assertThat(dialog.locator(".state-text")).hasText("IDLE");
		assertThat(dialog.locator("dl div")).hasText(new String[] { "forwardfalse", "conveyorRunningfalse" });
		page.evaluate("() => window.openDialog = document.querySelector('app-machine-details')");

		send("ConveyorBelt01", "isExecuting", "true");

		assertThat(node("ConveyorBelt01")).hasCSS("fill", GREEN);
		assertThat(page.locator("app-line-schematic .node[data-machine='ConveyorBelt01'] .state-label"))
				.hasText("RUNNING");
		assertThat(node("HighBay01")).hasCSS("fill", GREY);
		assertThat(dialog.locator(".state-text")).hasText("RUNNING");
		assertThat(dialog.locator("dl div")).hasText(new String[] { "forwardfalse", "conveyorRunningtrue" });
		Assertions.assertEquals(Boolean.TRUE,
				page.evaluate("() => window.openDialog === document.querySelector('app-machine-details')"));

		page.keyboard().press("Escape");
		assertThat(dialog).hasCount(0);
		assertThat(card("ConveyorBelt01").locator(".state-text")).hasText("RUNNING");

		send("ConveyorBelt01", "isExecuting", "false");

		assertThat(node("ConveyorBelt01")).hasCSS("fill", GREY);
		Assertions.assertTrue(pageErrors.isEmpty(), () -> "page errors: " + pageErrors);
	}

	@Test
	void opensTheDetailsWithTheKeyboardAndReturnsTheFocus() {
		page.navigate("/");
		assertThat(cards()).hasCount(6);
		// The four navigation links come first, then the cards.
		page.keyboard().press("Tab");
		page.keyboard().press("Tab");
		page.keyboard().press("Tab");
		page.keyboard().press("Tab");
		page.keyboard().press("Tab");
		Locator first = card("SortingLine01").getByRole(AriaRole.BUTTON);
		assertThat(first).isFocused();

		for (String key : new String[] { "Enter", "Space" }) {
			page.keyboard().press(key);
			assertThat(page.getByRole(AriaRole.DIALOG).locator("h2")).hasText("SortingLine01");
			page.keyboard().press("Escape");
			assertThat(page.getByRole(AriaRole.DIALOG)).hasCount(0);
			assertThat(first).isFocused();
		}
		Assertions.assertTrue(pageErrors.isEmpty(), () -> "page errors: " + pageErrors);
	}

	@Test
	void namesEveryAttributeOfTheApiInTheDetailsOfEachMachine() throws Exception {
		page.navigate("/");
		assertThat(cards()).hasCount(6);
		JsonNode twins = new ObjectMapper().readTree(page.request().get("/api/twins").text());
		Assertions.assertEquals(6, twins.size());

		for (JsonNode twin : twins) {
			String machine = twin.get("machineName").textValue();
			List<String> attributes = new ArrayList<>();
			twin.get("attributes").fieldNames().forEachRemaining(attributes::add);

			card(machine).getByRole(AriaRole.BUTTON).click();

			Locator dialog = page.getByRole(AriaRole.DIALOG);
			assertThat(dialog.locator("h2")).hasText(machine);
			assertThat(dialog.locator("dt")).hasText(attributes.toArray(String[]::new));
			dialog.getByRole(AriaRole.BUTTON, new Locator.GetByRoleOptions().setName("Close")).click();
			assertThat(dialog).hasCount(0);
		}
		Assertions.assertTrue(pageErrors.isEmpty(), () -> "page errors: " + pageErrors);
	}

	private Locator node(String machine) {
		return page.locator("app-line-schematic .node[data-machine='" + machine + "'] rect");
	}

	/** A real click at the chart's place; whatever lies on top there receives it. */
	private void clickChartOf(String machine) {
		Locator chart = card(machine).locator(".js-plotly-plot");
		chart.scrollIntoViewIfNeeded();
		BoundingBox box = chart.boundingBox();
		page.mouse().click(box.x + box.width / 2, box.y + box.height / 2);
	}

	private Locator cards() {
		return page.locator("app-machine-card");
	}

	private Locator card(String machine) {
		return cards().filter(new Locator.FilterOptions()
				.setHas(page.getByRole(AriaRole.HEADING, new Page.GetByRoleOptions().setName(machine).setExact(true))));
	}

	private void send(String machine, String signal, String value) {
		processor.process("PLC/Island 1/Type/" + machine + "/measurements/internal/" + signal,
				("{\"value\": " + value + "}").getBytes(StandardCharsets.UTF_8), Instant.now());
	}
}
