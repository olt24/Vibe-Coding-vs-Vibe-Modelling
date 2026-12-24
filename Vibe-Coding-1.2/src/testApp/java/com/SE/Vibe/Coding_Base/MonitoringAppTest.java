package com.SE.Vibe.Coding_Base;

import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.net.ServerSocket;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.TreeSet;
import java.util.regex.Pattern;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import com.microsoft.playwright.Browser;
import com.microsoft.playwright.Locator;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.Playwright;
import com.microsoft.playwright.assertions.LocatorAssertions;
import com.microsoft.playwright.options.AriaRole;
import com.microsoft.playwright.options.BoundingBox;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Timeout;
import org.springframework.boot.builder.SpringApplicationBuilder;
import org.springframework.context.ConfigurableApplicationContext;

/**
 * The monitoring view in a real browser. The test starts the application itself, so that it can stop it
 * under the open page and start it again on the same port.
 */
@Timeout(120)
class MonitoringAppTest {

	private static final List<String> PROCESS_ORDER = List.of("SortingLine01", "VacuumGripper02", "ConveyorBelt01",
			"VacuumGripper01", "MultiProcessing01", "HighBay01");

	private static final String GREY = "rgb(224, 224, 224)";
	private static final String GREEN = "rgb(200, 230, 201)";

	private final int port = freePort();
	private final List<String> browserErrors = new ArrayList<>();
	private volatile boolean backendDown;

	private ConfigurableApplicationContext application;
	private Playwright playwright;
	private Browser browser;
	private Page page;

	@BeforeEach
	void start() {
		application = startApplication();
		playwright = Playwright.create();
		browser = playwright.chromium().launch();
		page = browser.newPage();
		page.onPageError(browserErrors::add);
		page.onConsoleMessage(message -> {
			// While the test keeps the backend down, the browser reports each failed reconnect.
			boolean expected = backendDown && message.text().contains("WebSocket");
			if ("error".equals(message.type()) && !expected) {
				browserErrors.add(message.text());
			}
		});
	}

	@AfterEach
	void stop() {
		if (playwright != null) {
			playwright.close();
		}
		if (application != null) {
			application.close();
		}
		assertEquals(List.of(), browserErrors, "errors in the browser");
	}

	@Test
	void theCardsFollowTheLiveTwinsWithoutAReloadAndSurviveABackendRestart() {
		page.navigate("http://localhost:" + port + "/");

		Locator cards = page.locator("app-machine-card");
		assertThat(cards).hasCount(6);
		assertThat(cards.locator("mat-card-title")).hasText(PROCESS_ORDER.toArray(String[]::new));
		assertThat(page.locator("app-monitoring")).containsText("Showing live twins");
		assertThat(cards.locator(".state")).hasText(new String[] { "IDLE", "IDLE", "IDLE", "IDLE", "IDLE", "IDLE" });
		// Plotly has loaded and drawn a chart in every card.
		assertThat(page.locator("app-machine-card .js-plotly-plot")).hasCount(6);

		// A full page load would discard this marker.
		page.evaluate("window.ftdtMarker = true");
		send("SortingLine01", "isExecuting", "true");
		send("VacuumGripper01", "vacuumSensRotEncoderCounter", "2690");

		assertThat(card("SortingLine01").locator(".state")).hasText("RUNNING");
		assertThat(card("VacuumGripper01")).containsText("343.5°");
		// The next activity samples show the sorting line running.
		assertThat(card("SortingLine01").locator("figcaption"))
				.hasText(Pattern.compile("Running in [1-9]\\d* of the last \\d+ s"));
		assertEquals(true, page.evaluate("window.ftdtMarker"));

		card("SortingLine01").locator("mat-card-title button").click();
		assertThat(dialog().locator(".state")).hasText("RUNNING");
		assertThat(dialog().getByRole(AriaRole.ALERT)).hasCount(0);

		backendDown = true;
		application.close();

		assertThat(page.locator("app-monitoring").locator("[role=alert]"))
				.containsText("Connection to the backend lost");
		// The dialog covers that message, so it says so itself and keeps the last values.
		assertThat(dialog().getByRole(AriaRole.ALERT)).containsText("may be outdated");
		assertThat(dialog().locator(".state")).hasText("RUNNING");
		assertThat(card("SortingLine01").locator(".state")).hasText("RUNNING");
		assertThat(node("SortingLine01")).hasAttribute("data-state", "RUNNING");
		assertThat(page.locator(".live-data.outdated app-line-schematic")).hasCount(1);

		application = startApplication();

		assertThat(page.locator("[role=alert]"))
				.hasCount(0, new LocatorAssertions.HasCountOptions().setTimeout(15_000));
		// The new backend has a new, empty database: the view shows its current values.
		assertThat(dialog().locator(".state")).hasText("IDLE");
		assertThat(node("SortingLine01").locator("rect")).hasCSS("fill", GREY);
		page.keyboard().press("Escape");
		assertThat(dialog()).hasCount(0);
		assertThat(card("SortingLine01").locator(".state")).hasText("IDLE");
		backendDown = false;
		send("HighBay01", "isExecuting", "true");
		assertThat(card("HighBay01").locator(".state")).hasText("RUNNING");
		assertEquals(true, page.evaluate("window.ftdtMarker"), "the page was never reloaded");
	}

	@Test
	void theSchematicTurnsGreenAndOpenDetailsUpdate() {
		page.navigate("http://localhost:" + port + "/");

		assertThat(page.locator("app-line-schematic .node")).hasCount(6);
		assertThat(page.locator("app-line-schematic .edge")).hasCount(6);
		for (String machine : PROCESS_ORDER) {
			assertThat(node(machine).locator("rect")).hasCSS("fill", GREY);
			assertThat(node(machine).locator(".node-state")).hasText("IDLE");
			// It is really drawn, not only present in the document.
			BoundingBox box = node(machine).locator("rect").boundingBox();
			assertTrue(box.width > 100 && box.height > 40, machine + " is drawn " + box.width + " x " + box.height);
		}

		card("SortingLine01").locator(".summary").click();
		assertThat(dialog()).hasCount(1);
		assertThat(dialog().locator("h2")).hasText("SortingLine01");
		assertThat(dialog().locator(".state")).hasText("IDLE");
		assertThat(attribute("conveyorRunning")).hasText("false");
		assertThat(attribute("colorPresent")).hasText("none");
		dialog().evaluate("element => element.ftdtMarker = true");

		send("SortingLine01", "isExecuting", "true");

		assertThat(node("SortingLine01").locator("rect")).hasCSS("fill", GREEN);
		assertThat(node("SortingLine01").locator(".node-state")).hasText("RUNNING");
		assertThat(node("VacuumGripper02").locator("rect")).hasCSS("fill", GREY);
		// The schematic and the card show the same colour.
		assertThat(card("SortingLine01").locator(".state")).hasCSS("background-color", GREEN);
		assertThat(dialog().locator(".state")).hasText("RUNNING");
		assertThat(dialog().locator(".state")).hasCSS("background-color", GREEN);

		send("SortingLine01", "sortingLineActMotorConveyor", "true");

		assertThat(attribute("conveyorRunning")).hasText("true");
		assertEquals(true, dialog().evaluate("element => element.ftdtMarker"), "the dialog was not reopened");

		dialog().getByRole(AriaRole.BUTTON, new Locator.GetByRoleOptions().setName("Close")).click();
		assertThat(dialog()).hasCount(0);
	}

	@Test
	@SuppressWarnings("unchecked")
	void theDetailsOfEveryMachineListWhatTheBackendHoldsForIt() {
		page.navigate("http://localhost:" + port + "/");
		assertThat(page.locator("app-machine-card .js-plotly-plot")).hasCount(6);

		List<Map<String, Object>> twins = (List<Map<String, Object>>) page
				.evaluate("async () => (await fetch('/api/twins')).json()");
		assertEquals(6, twins.size());
		for (Map<String, Object> twin : twins) {
			String machine = (String) twin.get("machineName");
			Set<String> held = ((Map<String, Object>) twin.get("attributes")).keySet();

			// A click on the chart is a click on the card too.
			card(machine).locator("app-plotly-chart").click();

			assertThat(dialog()).hasCount(1);
			assertThat(dialog().locator("h2")).hasText(machine);
			assertThat(dialog().locator(".attribute")).hasCount(held.size());
			assertEquals(new TreeSet<>(held), new TreeSet<>(dialog().locator(".attribute dt").allInnerTexts()),
					machine);
			assertThat(dialog().locator(".attribute dd").filter(new Locator.FilterOptions().setHasText("unknown")))
					.hasCount(0);
			page.keyboard().press("Escape");
			assertThat(dialog()).hasCount(0);
		}
	}

	@Test
	void theDetailsOpenAndCloseWithTheKeyboard() {
		page.navigate("http://localhost:" + port + "/");
		Locator first = card("SortingLine01").locator("mat-card-title button");
		Locator second = card("VacuumGripper02").locator("mat-card-title button");

		first.focus();
		page.keyboard().press("Tab");
		assertThat(second).isFocused();

		for (String key : List.of("Enter", "Space")) {
			page.keyboard().press(key);

			assertThat(dialog().locator("h2")).hasText("VacuumGripper02");
			// The focus is inside the dialog, and the key that opened it has not closed it again.
			assertThat(dialog().locator(":focus")).hasCount(1);
			page.waitForTimeout(500);
			assertThat(dialog()).hasCount(1);

			page.keyboard().press("Escape");

			assertThat(dialog()).hasCount(0);
			assertThat(second).isFocused();
		}
	}

	@Test
	void theLongestDetailsFitIntoAShortWindowAndScroll() {
		page.setViewportSize(660, 320);
		page.navigate("http://localhost:" + port + "/");

		card("HighBay01").locator(".summary").click();

		assertThat(dialog().locator(".attribute")).hasCount(8);
		Locator close = dialog().getByRole(AriaRole.BUTTON, new Locator.GetByRoleOptions().setName("Close"));
		// The dialog grows into place, so wait until it has its final size.
		page.waitForTimeout(500);
		BoundingBox box = dialog().boundingBox();
		assertTrue(box.y >= 0 && box.y + box.height <= 320, "the dialog spans " + box.y + " + " + box.height);
		assertThat(close).isInViewport(new LocatorAssertions.IsInViewportOptions().setRatio(1));
		Locator last = dialog().locator(".attribute").last();
		last.scrollIntoViewIfNeeded();
		assertThat(last).isInViewport(new LocatorAssertions.IsInViewportOptions().setRatio(1));
	}

	private Locator node(String machine) {
		return page.locator("app-line-schematic .node[data-machine='" + machine + "']");
	}

	private Locator dialog() {
		return page.locator("mat-dialog-container");
	}

	/** The value the open dialog shows for an attribute. */
	private Locator attribute(String name) {
		return dialog().locator(".attribute:has(dt:text-is('" + name + "')) dd");
	}

	private ConfigurableApplicationContext startApplication() {
		return new SpringApplicationBuilder(VibeCodingBaseApplication.class)
				.run("--server.port=" + port, "--ftdt.mqtt.enabled=false",
						"--ftdt.db.url=jdbc:h2:mem:monitoring-" + System.nanoTime());
	}

	private Locator card(String machine) {
		return page.locator("app-machine-card:has([data-machine='" + machine + "'])");
	}

	private void send(String machine, String signal, String value) {
		application.getBean(MessageProcessor.class).process(
				"PLC/Island 1/Station/" + machine + "/measurements/internal/" + signal,
				("{\"value\": " + value + "}").getBytes(StandardCharsets.UTF_8), Instant.now());
	}

	private static int freePort() {
		try (ServerSocket socket = new ServerSocket(0)) {
			return socket.getLocalPort();
		}
		catch (IOException e) {
			throw new IllegalStateException(e);
		}
	}
}
