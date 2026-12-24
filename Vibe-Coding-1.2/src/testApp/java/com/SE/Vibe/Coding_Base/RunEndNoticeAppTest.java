package com.SE.Vibe.Coding_Base;

import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.time.Duration;
import java.util.ArrayList;
import java.util.List;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.microsoft.playwright.Browser;
import com.microsoft.playwright.Locator;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.Playwright;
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

/** The offer of a run's results when it ends, in a real browser (SIM-10). */
@Timeout(120)
@SpringBootTest(webEnvironment = WebEnvironment.RANDOM_PORT, properties = {
		"ftdt.mqtt.enabled=false",
		"ftdt.db.url=jdbc:h2:mem:testapp-run-end"
})
class RunEndNoticeAppTest {

	@LocalServerPort
	private int port;

	@Autowired
	private TestRestTemplate http;

	private final ObjectMapper json = new ObjectMapper();
	private final List<String> browserErrors = new ArrayList<>();
	private Playwright playwright;
	private Browser browser;

	@BeforeEach
	void openBrowser() {
		playwright = Playwright.create();
		browser = playwright.chromium().launch();
	}

	@AfterEach
	void close() {
		http.postForEntity("/api/simulation/stop", null, String.class);
		playwright.close();
		assertEquals(List.of(), browserErrors, "errors in the browser");
	}

	@Test
	void aRunStoppedWhileTheMonitoringViewIsOpenIsOfferedAndItsResultsOpen() throws Exception {
		// An earlier run, so that "the correct results" are not simply the only ones.
		long earlier = start(1, 500, "1.0");
		waitUntilNoRunIsActive();
		Page page = open("/");
		assertThat(page.locator("app-machine-card")).hasCount(6);
		// What had ended before the page was opened is not offered.
		assertThat(notices(page)).hasCount(0);

		long stopped = start(600, 7, "2.5");
		assertThat(page.locator(".run-indicator")).containsText("Run " + stopped + " active");
		assertThat(notices(page)).hasCount(0);
		page.evaluate("window.ftdtMarker = true");
		page.locator("nav a").first().focus();

		// Stopped by another client: the monitoring view has no stop button of its own.
		http.postForEntity("/api/simulation/stop", null, String.class);

		assertThat(notices(page)).hasCount(1);
		assertThat(notices(page).locator(".text")).hasText("Run " + stopped + " has ended.");
		page.waitForTimeout(700);
		assertThat(page).hasURL(url("/"));
		assertEquals("Monitoring", page.evaluate("() => document.activeElement.textContent.trim()"),
				"the focus moved");
		assertThat(notices(page)).hasCount(1);

		page.getByRole(AriaRole.LINK,
				new Page.GetByRoleOptions().setName("Open results of run " + stopped)).click();

		assertThat(page).hasURL(url("/runs/" + stopped));
		assertThat(page.locator("h1")).hasText("Run " + stopped);
		assertThat(page.locator(".parameters .speed")).hasText("7");
		assertThat(page.locator(".parameters .interval")).hasText("2.5 min");
		assertThat(page.locator("app-run-results .figures .generated")).isVisible();
		assertThat(notices(page)).hasCount(0);
		assertEquals(true, page.evaluate("window.ftdtMarker"), "the page was loaded anew");
		assertTrue(earlier < stopped);
	}

	@Test
	void onThePageOfTheVeryRunThatEndedTheOfferShowsItsResultsFromTheTop() throws Exception {
		long id = start(600, 1, "1.0");
		Page page = open("/runs/" + id);
		page.setViewportSize(360, 500);
		assertThat(page.locator(".state")).containsText("This run is going on.");
		http.postForEntity("/api/simulation/stop", null, String.class);
		assertThat(notices(page)).hasCount(1);
		assertThat(page.locator(".charts .js-plotly-plot")).hasCount(6);
		page.evaluate("() => window.scrollTo(0, document.documentElement.scrollHeight)");
		page.waitForTimeout(300);
		assertTrue(((Number) page.evaluate("() => window.scrollY")).intValue() > 1000, "scrolled far down");

		// The link leads to the page that is shown already: it is the scrolling that shows the results.
		notices(page).getByRole(AriaRole.LINK).click();

		assertThat(notices(page)).hasCount(0);
		page.waitForTimeout(700);
		assertEquals(0, ((Number) page.evaluate("() => window.scrollY")).intValue(), "left where it was");
		assertThat(page).hasURL(url("/runs/" + id));
	}

	@Test
	void everyOpenPageOffersARunThatReachesItsDurationAndEachOfferIsItsOwn() throws Exception {
		Page tracking = open("/tracking");
		Page list = open("/runs");
		assertThat(tracking.locator("h1")).hasText("Package tracking");
		assertThat(list.locator("h1")).hasText("Stored runs");

		long id = start(5, 500, "1.0");

		for (Page page : List.of(tracking, list)) {
			assertThat(notices(page).locator(".text")).hasText("Run " + id + " has ended.");
		}
		// Also under a view that does not fill the window, the notice is at the window's bottom.
		assertEquals(720, number(tracking.locator("app-run-end-notices"),
				"host => Math.round(host.getBoundingClientRect().bottom)"), 1, "not at the bottom of the window");
		assertEquals(0, ((Number) tracking.evaluate("() => document.documentElement.scrollHeight"
				+ " - document.documentElement.clientHeight")).intValue(), "the short view scrolls");
		notices(tracking).getByRole(AriaRole.BUTTON).click();
		assertThat(notices(tracking)).hasCount(0);
		assertThat(notices(list)).hasCount(1);
		assertThat(tracking).hasURL(url("/tracking"));
	}

	@Test
	void manyOffersLeaveTheViewUsableOnAPhoneAndAChosenOneOpensAtItsTop() throws Exception {
		Page page = open("/simulation");
		page.setViewportSize(360, 700);
		assertThat(page.locator(".progress .state")).hasText("No run is active.");
		List<Long> ids = new ArrayList<>();
		for (int i = 0; i < 12; i++) {
			ids.add(0, start(1, 500, "1.0"));
			waitUntilNoRunIsActive();
		}
		assertThat(notices(page)).hasCount(12);
		assertThat(notices(page).locator(".text")).hasText(
				ids.stream().map(id -> "Run " + id + " has ended.").toArray(String[]::new));

		// At the top of a long view the notices are in sight at the bottom of the window.
		page.evaluate("() => window.scrollTo(0, 0)");
		Locator list = page.locator("app-run-end-notices ul");
		assertEquals(700, number(list, "box => Math.round(box.getBoundingClientRect().bottom)"), 1);
		int height = number(list, "box => Math.round(box.getBoundingClientRect().height)");
		assertTrue(height <= 0.4 * 700 + 3, "the notices are " + height + " px high");
		assertTrue(number(list, "box => box.scrollHeight - box.clientHeight") > 0, "they scroll among themselves");
		assertEquals(0, ((Number) page.evaluate("() => document.documentElement.scrollWidth"
				+ " - document.documentElement.clientWidth")).intValue(), "the page scrolls sideways");
		assertEquals(0, number(list, "box => box.scrollWidth - box.clientWidth"), "a notice is cut off");

		// At the end of the view nothing of it is behind them.
		page.evaluate("() => window.scrollTo(0, document.documentElement.scrollHeight)");
		page.waitForTimeout(300);
		int hidden = ((Number) page.evaluate("() => Math.round(document.querySelector('main')"
				+ ".getBoundingClientRect().bottom - document.querySelector('app-run-end-notices')"
				+ ".getBoundingClientRect().top)")).intValue();
		assertTrue(hidden <= 0, hidden + " px of the view are hidden");
		assertTrue(((Number) page.evaluate("() => window.scrollY")).intValue() > 300, "scrolled far down");

		long chosen = ids.get(0);
		page.getByRole(AriaRole.LINK,
				new Page.GetByRoleOptions().setName("Open results of run " + chosen).setExact(true)).click();

		assertThat(page).hasURL(url("/runs/" + chosen));
		assertThat(page.locator("app-run-results")).hasCount(1);
		page.waitForTimeout(700);
		assertEquals(0, ((Number) page.evaluate("() => window.scrollY")).intValue(), "opened scrolled down");
		assertThat(notices(page)).hasCount(11);
	}

	private static int number(Locator element, String script) {
		return ((Number) element.evaluate(script)).intValue();
	}

	private static Locator notices(Page page) {
		return page.locator("app-run-end-notices li");
	}

	private Page open(String path) {
		Page page = browser.newPage();
		page.onPageError(browserErrors::add);
		page.onConsoleMessage(message -> {
			if ("error".equals(message.type())) {
				browserErrors.add(message.text());
			}
		});
		page.navigate("http://localhost:" + port + path);
		return page;
	}

	private String url(String path) {
		return "http://localhost:" + port + path;
	}

	private void waitUntilNoRunIsActive() throws Exception {
		long deadline = System.nanoTime() + Duration.ofSeconds(30).toNanos();
		while (json.readTree(http.getForObject("/api/simulation", String.class)).get("running").asBoolean()) {
			assertTrue(System.nanoTime() < deadline, "the run does not end");
			Thread.sleep(50);
		}
	}

	private long start(int minutes, int speed, String g) throws Exception {
		HttpHeaders headers = new HttpHeaders();
		headers.setContentType(MediaType.APPLICATION_JSON);
		String body = "{\"simulationDays\":0,\"simulationHours\":" + minutes / 60 + ",\"simulationMinutes\":"
				+ minutes % 60 + ",\"speedMultiplier\":" + speed + ",\"packageGenerationInterval\":" + g
				+ ",\"machinePowerMultipliers\":{\"SortingLine01\":1.0,\"VacuumGripper02\":1.0,"
				+ "\"ConveyorBelt01\":1.0,\"VacuumGripper01\":1.0,\"MultiProcessing01\":1.0,\"HighBay01\":1.0}}";
		ResponseEntity<String> answer = http.postForEntity("/api/simulation/start", new HttpEntity<>(body, headers),
				String.class);
		assertEquals(HttpStatus.CREATED, answer.getStatusCode(), answer.getBody());
		JsonNode started = json.readTree(answer.getBody());
		return started.get("runId").asLong();
	}
}
