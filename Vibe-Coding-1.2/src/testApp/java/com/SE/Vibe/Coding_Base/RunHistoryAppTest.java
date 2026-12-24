package com.SE.Vibe.Coding_Base;

import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.ArrayList;
import java.util.List;
import java.util.regex.Pattern;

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
import org.springframework.test.annotation.DirtiesContext;

/** The stored runs in a real browser: the list, a run and the comparison, with four real runs. */
@Timeout(120)
@DirtiesContext
@SpringBootTest(webEnvironment = WebEnvironment.RANDOM_PORT, properties = {
		"ftdt.mqtt.enabled=false",
		"ftdt.db.url=jdbc:h2:mem:testapp-run-history"
})
class RunHistoryAppTest {

	private static final String DASH = "—";

	@LocalServerPort
	private int port;

	@Autowired
	private TestRestTemplate http;

	private final List<String> browserErrors = new ArrayList<>();
	private Playwright playwright;
	private Page page;

	@BeforeEach
	void openBrowser() {
		playwright = Playwright.create();
		Browser browser = playwright.chromium().launch();
		page = browser.newPage();
		page.onPageError(browserErrors::add);
		page.onConsoleMessage(message -> {
			// The browser itself reports the request for a run that does not exist.
			if ("error".equals(message.type()) && !message.text().contains("status of 404")) {
				browserErrors.add(message.text());
			}
		});
	}

	@AfterEach
	void close() {
		http.postForEntity("/api/simulation/stop", null, String.class);
		playwright.close();
		assertEquals(List.of(), browserErrors, "errors in the browser");
	}

	@Test
	void fourRunsAreListedNewestFirstCanBeOpenedAndTheThreeNewestCompared() throws InterruptedException {
		page.navigate(url("/runs/compare"));
		assertThat(page.locator(".empty")).containsText("No runs are stored yet");
		page.navigate(url("/runs"));
		assertThat(page.locator(".empty")).containsText("No runs are stored yet");

		// Three short runs: 1 simulated minute at s = 500 takes 0.12 s.
		long first = endedRun(run(1, 500, "1.5", "0.5", "2.0"));
		long second = endedRun(run(1, 400, "2.0", "1.0", "1.0"));
		long third = endedRun(run(2, 500, "3.0", "1.0", "1.1"));
		page.navigate(url("/runs"));
		assertRows(third, second, first);
		page.evaluate("window.ftdtMarker = true");

		// A fourth, started elsewhere while the list is open, and still going on.
		long fourth = start(run(600, 1, "1.0", "1.0", "1.0"));
		assertRows(fourth, third, second, first);
		Locator going = row(fourth);
		assertThat(going.locator(".run-state")).hasText("Active");
		assertThat(going.locator(".duration")).hasText(DASH);
		stop();
		assertThat(going.locator(".run-state")).hasCount(0);
		assertThat(going.locator(".duration")).hasText(Pattern.compile("\\d+:\\d\\d:\\d\\d"));
		assertEquals(true, page.evaluate("window.ftdtMarker"), "the list was never reloaded as a page");

		assertThat(row(first).locator("td")).containsText(new String[] { "Run " + first, "20" });
		assertThat(row(first).locator(".speed")).hasText("500");
		assertThat(row(first).locator(".interval")).hasText("1.5");
		assertThat(row(first).locator(".adjusted")).hasText("2");
		assertThat(row(third).locator(".adjusted")).hasText("1");
		assertThat(row(second).locator(".adjusted")).hasText("0");
		assertNoSidewaysScrolling("the list");

		// Opening a run, through its row.
		row(first).locator(".speed").click();
		assertThat(page).hasURL(url("/runs/" + first));
		assertOpenedRun(first);
		// And again by its address.
		page.reload();
		assertOpenedRun(first);
		assertNoSidewaysScrolling("a run");

		page.getByRole(AriaRole.LINK, new Page.GetByRoleOptions().setName("Run comparison")).click();
		assertCompared(fourth, third, second);
		assertThat(page.locator("tr.expected td")).hasText(new String[] { "600", "1", "1" });
		assertThat(page.locator("tr.difference td").first()).hasText(Pattern.compile("-9\\d\\.\\d\\d %"));
		assertThat(page.locator("tr.difference td").nth(2)).hasText("0.00 %");
		assertThat(page.locator("tr.energy td").first()).hasText(Pattern.compile("\\d+\\.\\d\\d"));
		assertThat(page.locator("tr.per-hour td").first()).hasText(Pattern.compile("\\d+\\.\\d\\d"));
		assertNoSidewaysScrolling("the comparison");
		// Side by side also on a phone: all three runs, without scrolling the table either.
		page.setViewportSize(360, 700);
		assertEquals(0, page.evaluate("() => { const box = document.querySelector('.scroll');"
				+ " return box.scrollWidth - box.clientWidth; }"), "the comparison does not fit at 360 px");
		page.setViewportSize(1280, 720);

		// A run too short to be seen as active still reaches the open view, with its results.
		long fifth = endedRun(run(1, 500, "1.0", "1.0", "1.0"));
		assertCompared(fifth, fourth, third);
		assertThat(page.locator("tr.generated td").first()).hasText("1");

		page.navigate(url("/runs/999999"));
		assertThat(page.locator("h1")).hasText("Run not found");
		page.navigate(url("/runs/abc"));
		assertThat(page.locator("h1")).hasText("Run not found");
	}

	private void assertOpenedRun(long id) {
		assertThat(page.locator("h1")).hasText("Run " + id);
		assertThat(page.locator(".simulated-duration")).hasText("0 d 0 h 1 min (1 min)");
		assertThat(page.locator(".speed")).hasText("500");
		assertThat(page.locator(".interval")).hasText("1.5 min");
		assertThat(page.locator(".multipliers dd")).hasText(new String[] { "0.5", "1.0", "1.0", "1.0", "1.0", "2.0" });
	}

	private Locator row(long id) {
		return page.locator("tbody tr[data-run='" + id + "']");
	}

	private void assertRows(long... ids) {
		assertThat(page.locator("tbody tr")).hasCount(ids.length);
		assertThat(page.locator("tbody a.name")).hasText(names(ids));
	}

	private void assertCompared(long... ids) {
		assertThat(page.locator("table.comparison thead a")).hasText(names(ids));
	}

	private static String[] names(long... ids) {
		return java.util.Arrays.stream(ids).mapToObj(id -> "Run " + id).toArray(String[]::new);
	}

	private void assertNoSidewaysScrolling(String view) {
		page.setViewportSize(360, 700);
		assertEquals(0, page.evaluate("() => document.documentElement.scrollWidth"
				+ " - document.documentElement.clientWidth"), view + " scrolls the page sideways at 360 px");
		page.setViewportSize(1280, 720);
	}

	/** Parameters with this duration, s and g, and the m of the first and the last machine. */
	private static String run(int minutes, int speed, String g, String sortingLine, String highBay) {
		return "{\"simulationDays\":0,\"simulationHours\":0,\"simulationMinutes\":" + minutes
				+ ",\"speedMultiplier\":" + speed + ",\"packageGenerationInterval\":" + g
				+ ",\"machinePowerMultipliers\":{\"SortingLine01\":" + sortingLine
				+ ",\"VacuumGripper02\":1.0,\"ConveyorBelt01\":1.0,\"VacuumGripper01\":1.0,"
				+ "\"MultiProcessing01\":1.0,\"HighBay01\":" + highBay + "}}";
	}

	private long start(String parameters) {
		HttpHeaders headers = new HttpHeaders();
		headers.setContentType(MediaType.APPLICATION_JSON);
		ResponseEntity<String> answer = http.postForEntity("/api/simulation/start",
				new HttpEntity<>(parameters, headers), String.class);
		assertEquals(HttpStatus.CREATED, answer.getStatusCode(), answer.getBody());
		return Long.parseLong(answer.getBody().replaceAll("\\D", ""));
	}

	/** Starts a short run and waits until it has ended by itself. */
	private long endedRun(String parameters) throws InterruptedException {
		long id = start(parameters);
		long deadline = System.nanoTime() + 20_000_000_000L;
		while (!http.getForObject("/api/runs/" + id, String.class).contains("\"state\":\"ENDED\"")) {
			if (System.nanoTime() > deadline) {
				throw new AssertionError("run " + id + " did not end");
			}
			Thread.sleep(50);
		}
		return id;
	}

	private void stop() {
		assertEquals(HttpStatus.OK, http.postForEntity("/api/simulation/stop", null, String.class).getStatusCode());
	}

	private String url(String path) {
		return "http://localhost:" + port + path;
	}
}
