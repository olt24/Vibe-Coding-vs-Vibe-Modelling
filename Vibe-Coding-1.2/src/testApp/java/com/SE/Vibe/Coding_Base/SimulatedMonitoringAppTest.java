package com.SE.Vibe.Coding_Base;

import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.regex.Pattern;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import com.microsoft.playwright.Browser;
import com.microsoft.playwright.Locator;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.Playwright;
import com.microsoft.playwright.assertions.LocatorAssertions;
import com.microsoft.playwright.options.BoundingBox;
import com.microsoft.playwright.options.AriaRole;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Timeout;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.SpringBootTest.WebEnvironment;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.boot.web.server.LocalServerPort;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;

/** The monitoring view during a run, while messages of the line keep arriving. */
@Timeout(120)
@SpringBootTest(webEnvironment = WebEnvironment.RANDOM_PORT, properties = {
		"ftdt.mqtt.enabled=false",
		"ftdt.db.url=jdbc:h2:mem:testapp-simulated-monitoring"
})
class SimulatedMonitoringAppTest {

	/** Ten simulated hours at s = 20 take half an hour: the run lasts until the test stops it. */
	private static final String RUN = "{\"simulationDays\":0,\"simulationHours\":10,\"simulationMinutes\":0,"
			+ "\"speedMultiplier\":20,\"packageGenerationInterval\":1.0,\"machinePowerMultipliers\":"
			+ "{\"SortingLine01\":1.0,\"VacuumGripper02\":1.0,\"ConveyorBelt01\":1.0,\"VacuumGripper01\":1.0,"
			+ "\"MultiProcessing01\":1.0,\"HighBay01\":1.0}}";

	@LocalServerPort
	private int port;

	@Autowired
	private TestRestTemplate http;

	@Autowired
	private MessageProcessor processor;

	private final List<String> browserErrors = new ArrayList<>();
	private final ScheduledExecutorService line = Executors.newSingleThreadScheduledExecutor();
	private final AtomicInteger sent = new AtomicInteger();
	private Playwright playwright;
	private Page page;

	@BeforeEach
	void openMonitoring() {
		playwright = Playwright.create();
		Browser browser = playwright.chromium().launch();
		page = browser.newPage();
		page.onPageError(browserErrors::add);
		page.onConsoleMessage(message -> {
			if ("error".equals(message.type())) {
				browserErrors.add(message.text());
			}
		});
		page.navigate("http://localhost:" + port + "/");
	}

	@AfterEach
	void close() throws InterruptedException {
		line.shutdownNow();
		assertTrue(line.awaitTermination(5, TimeUnit.SECONDS));
		http.postForEntity("/api/simulation/stop", null, String.class);
		playwright.close();
		assertEquals(List.of(), browserErrors, "errors in the browser");
	}

	@Test
	void showsTheSimulatedLineDuringARunAndTheCurrentLiveLineAfterIt() {
		send("HighBay01", "highbaySensHorizontalEncoderCounter", "111");
		assertThat(label()).containsText("Showing live twins");
		assertThat(summary("HighBay01")).containsText("111 counts");
		assertThat(page.locator("svg .package")).hasCount(0);
		assertThat(page.locator(".legend")).hasCount(0);
		page.evaluate("window.ftdtMarker = true");
		// The line goes on sending: the high bay counts up all the time.
		line.scheduleAtFixedRate(() -> send("HighBay01", "highbaySensHorizontalEncoderCounter",
				Integer.toString(1_000 + sent.incrementAndGet())), 0, 50, TimeUnit.MILLISECONDS);
		assertThat(summary("HighBay01")).containsText(Pattern.compile("1\\d{3} counts"));

		long run = start();

		assertThat(label()).containsText("Showing simulated twins of run " + run);
		assertThat(label()).not().containsText("live");
		assertThat(summary("HighBay01")).containsText("State name");
		assertThat(summary("HighBay01")).not().containsText("counts");
		assertThat(page.locator("app-machine-card .summary").filter(new Locator.FilterOptions().setHasText("counts")))
				.hasCount(0);
		assertThat(page.locator("app-machine-card")).hasCount(6);

		// Package 0 is drawn, named in the legend, and moves on from the sorting line.
		Locator entry = page.locator(".legend li[data-package='0']");
		assertThat(entry).hasText(Pattern.compile("Package 0 · (RED|BLUE|WHITE) · \\w+0[12]"));
		assertThat(page.locator("svg .package[data-package='0'] text")).hasText("Package 0");
		assertThat(entry).not().containsText("SortingLine01");
		assertPackagesAgreeWithTheLegend();

		// VacuumGripper02 receives every package, so it soon has some heat.
		button("VacuumGripper02").click();
		Locator dialog = page.locator("mat-dialog-container");
		assertThat(dialog.locator(".simulated h3")).hasText("Simulated twin of run " + run);
		assertThat(dialog.locator(".overload")).hasText(Pattern.compile("[1-9]\\d* % \\(heat level [1-9]\\d*\\)"),
				new LocatorAssertions.HasTextOptions().setTimeout(20_000));
		assertThat(dialog.locator(".overheating-counter")).hasText(Pattern.compile("\\d+"));
		assertThat(dialog.locator("h3").last()).hasText("Attributes (live values)");
		assertThat(dialog.locator(".live-state-value")).hasText("IDLE");
		send("VacuumGripper02", "isExecuting", "true");
		send("VacuumGripper02", "vacuumSensVerticalEncoderCounter", "1500");
		assertThat(dialog.locator(".live-state-value")).hasText("RUNNING");
		assertThat(dialog.locator(".attribute:has(dt:text-is('height')) dd")).hasText("100 mm");
		page.keyboard().press("Escape");
		assertThat(dialog).hasCount(0);

		// The live messages of all this time have not touched the cards.
		assertThat(summary("HighBay01")).not().containsText("counts");
		assertTrue(sent.get() > 20, "the line sent only " + sent.get() + " messages");

		line.shutdown();
		send("HighBay01", "highbaySensHorizontalEncoderCounter", "4242");
		assertEquals(HttpStatus.OK, http.postForEntity("/api/simulation/stop", null, String.class).getStatusCode());

		assertThat(label()).containsText("Showing live twins");
		assertThat(summary("HighBay01")).containsText("4242 counts");
		assertThat(summary("VacuumGripper02")).containsText("100 mm");
		assertThat(page.locator("app-machine-card:has([data-machine='VacuumGripper02']) .state")).hasText("RUNNING");
		assertThat(page.locator("app-line-schematic .node[data-machine='VacuumGripper02']"))
				.hasAttribute("data-state", "RUNNING");
		assertThat(page.locator("svg .package")).hasCount(0);
		assertThat(page.locator(".legend")).hasCount(0);
		assertEquals(true, page.evaluate("window.ftdtMarker"), "the page was never reloaded");
	}

	@Test
	void theLegendStandsBesideTheSchematicFrom1024PixelsAndDetailsFitAShortWindow() {
		start();
		assertThat(page.locator(".legend li[data-package]").first()).isVisible();

		for (int width : new int[] { 1920, 1280, 1024 }) {
			page.setViewportSize(width, 768);
			BoundingBox drawing = page.locator("app-line-schematic svg").boundingBox();
			BoundingBox legend = page.locator(".legend").boundingBox();
			assertTrue(legend.x >= drawing.x + drawing.width && legend.y < drawing.y + drawing.height,
					"at " + width + " px the drawing spans " + drawing.x + " + " + drawing.width + " x " + drawing.y
							+ " + " + drawing.height + ", the legend starts at " + legend.x + ", " + legend.y);
			assertNoSidewaysScrolling(width);
		}
		page.setViewportSize(360, 700);
		BoundingBox drawing = page.locator("app-line-schematic svg").boundingBox();
		assertTrue(page.locator(".legend").boundingBox().y >= drawing.y + drawing.height, "below it where narrow");
		assertNoSidewaysScrolling(360);

		// The longest details there are, with the simulated part on top.
		page.setViewportSize(660, 320);
		button("HighBay01").click();
		Locator dialog = page.locator("mat-dialog-container");
		assertThat(dialog.locator(".simulated")).isVisible();
		assertThat(dialog.locator(".attribute")).hasCount(8);
		// The dialog grows into place, so wait until it has its final size.
		page.waitForTimeout(500);
		BoundingBox box = dialog.boundingBox();
		assertTrue(box.y >= 0 && box.y + box.height <= 320, "the dialog spans " + box.y + " + " + box.height);
		assertThat(dialog.getByRole(AriaRole.BUTTON, new Locator.GetByRoleOptions().setName("Close")))
				.isInViewport(new LocatorAssertions.IsInViewportOptions().setRatio(1));
		for (Locator part : List.of(dialog.locator(".attribute").last(), dialog.locator(".overload"))) {
			part.scrollIntoViewIfNeeded();
			assertThat(part).isInViewport(new LocatorAssertions.IsInViewportOptions().setRatio(1));
		}
	}

	private void assertNoSidewaysScrolling(int width) {
		assertEquals(0, page.evaluate("() => document.documentElement.scrollWidth"
				+ " - document.documentElement.clientWidth"), "the page scrolls sideways at " + width + " px");
	}

	/** Read in one go, between two messages, so that the drawing and the legend are of the same moment. */
	private void assertPackagesAgreeWithTheLegend() {
		Object disagreement = page.evaluate("() => {"
				+ " const drawn = [...document.querySelectorAll('svg .package')].map(p => 'Package ' + p.dataset.package"
				+ "   + ' · ' + p.dataset.colour + ' · ' + p.closest('.node').dataset.machine);"
				+ " const named = [...document.querySelectorAll('.legend li:not(.none)')]"
				+ "   .map(li => li.textContent.replace(/\\s+/g, ' ').trim());"
				+ " return drawn.length > 0 && JSON.stringify(drawn.sort()) === JSON.stringify(named.sort())"
				+ "   ? '' : JSON.stringify({ drawn, named }); }");
		assertEquals("", disagreement);
	}

	private long start() {
		HttpHeaders headers = new HttpHeaders();
		headers.setContentType(MediaType.APPLICATION_JSON);
		ResponseEntity<String> answer = http.postForEntity("/api/simulation/start", new HttpEntity<>(RUN, headers),
				String.class);
		assertEquals(HttpStatus.CREATED, answer.getStatusCode(), answer.getBody());
		return Long.parseLong(answer.getBody().replaceAll("\\D", ""));
	}

	private Locator label() {
		return page.locator("app-monitoring .source");
	}

	private Locator summary(String machine) {
		return page.locator("app-machine-card:has([data-machine='" + machine + "']) .summary");
	}

	private Locator button(String machine) {
		return page.getByRole(AriaRole.BUTTON, new Page.GetByRoleOptions().setName(machine).setExact(true));
	}

	private void send(String machine, String signal, String value) {
		processor.process("PLC/Island 1/Station/" + machine + "/measurements/internal/" + signal,
				("{\"value\": " + value + "}").getBytes(StandardCharsets.UTF_8), Instant.now());
	}
}
