package com.SE.Vibe.Coding_Base;

import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.regex.Pattern;

import com.microsoft.playwright.Browser;
import com.microsoft.playwright.Locator;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.Playwright;
import com.microsoft.playwright.assertions.LocatorAssertions;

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

/** The package tracking view during a real run. */
@Timeout(120)
@SpringBootTest(webEnvironment = WebEnvironment.RANDOM_PORT, properties = {
		"ftdt.mqtt.enabled=false",
		"ftdt.db.url=jdbc:h2:mem:testapp-tracking"
})
class TrackingAppTest {

	/** Ten simulated hours at s = 500 take 72 s; the 101st package comes after about 13 s. */
	private static final String RUN = "{\"simulationDays\":0,\"simulationHours\":10,\"simulationMinutes\":0,"
			+ "\"speedMultiplier\":500,\"packageGenerationInterval\":1.0,\"machinePowerMultipliers\":"
			+ "{\"SortingLine01\":1.0,\"VacuumGripper02\":1.0,\"ConveyorBelt01\":1.0,\"VacuumGripper01\":1.0,"
			+ "\"MultiProcessing01\":1.0,\"HighBay01\":1.0}}";

	/**
	 * Reads the table and the figures in one go, so that all are of the same message, and says what is wrong
	 * with them, or nothing.
	 */
	private static final String CHECK = """
			() => {
			  const text = (element) => element.textContent.replace(/\\s+/g, ' ').trim();
			  const rows = [...document.querySelectorAll('tbody tr')].map((row) => [...row.cells].map(text));
			  const caption = text(document.querySelector('caption'));
			  const created = Number(/(\\d+) packages created/.exec(caption)[1]);
			  const perColour = [...document.querySelectorAll('.colour-count strong')].map((n) => Number(n.textContent));
			  const ids = rows.map((row) => Number(row[0]));
			  const wrong = [];
			  if (rows.length !== Math.min(created, 100)) wrong.push(`${rows.length} rows of ${created}`);
			  if (ids.some((id, i) => id !== created - 1 - i)) wrong.push(`IDs ${ids}`);
			  if (perColour.reduce((a, b) => a + b, 0) !== created) wrong.push(`colours ${perColour} of ${created}`);
			  const places = { SortingLine01: ['0.0'], VacuumGripper02: ['14.3'], ConveyorBelt01: ['28.6'],
			    VacuumGripper01: ['42.9', '71.4'], MultiProcessing01: ['57.1'], HighBay01: ['85.7'], completed: ['100.0'] };
			  for (const [id, colour, machine, progress] of rows) {
			    if (!['RED', 'BLUE', 'WHITE'].includes(colour)) wrong.push(`colour ${colour}`);
			    if (!(places[machine] ?? []).includes(progress.replace(' %', ''))) wrong.push(`${id}: ${machine} ${progress}`);
			  }
			  const throughput = text(document.querySelector('.throughput'));
			  if (throughput !== (created * 60 / 600).toFixed(2) + ' packages/h') wrong.push(`${throughput} for ${created}`);
			  return { wrong: wrong.join('; '), rows: rows.length, created };
			}
			""";

	@LocalServerPort
	private int port;

	@Autowired
	private TestRestTemplate http;

	private final List<String> browserErrors = new ArrayList<>();
	private Playwright playwright;
	private Page page;

	@BeforeEach
	void openTracking() {
		playwright = Playwright.create();
		Browser browser = playwright.chromium().launch();
		page = browser.newPage();
		page.onPageError(browserErrors::add);
		page.onConsoleMessage(message -> {
			if ("error".equals(message.type())) {
				browserErrors.add(message.text());
			}
		});
		page.navigate("http://localhost:" + port + "/tracking");
	}

	@AfterEach
	void close() {
		http.postForEntity("/api/simulation/stop", null, String.class);
		playwright.close();
		assertEquals(List.of(), browserErrors, "errors in the browser");
	}

	@Test
	void listsTheLatest100PackagesWithFiguresOverAllOfThemWhileARunIsActive() {
		Locator state = page.locator("app-tracking .state");
		assertThat(state).containsText("Package tracking is available while a run is active.");
		assertThat(page.locator("table")).hasCount(0);
		page.evaluate("window.ftdtMarker = true");

		start();

		assertThat(page.locator("tbody tr[data-package='0']")).hasCount(1);
		assertThat(page.locator(".colour-count")).hasCount(3);
		assertThat(page.locator(".throughput")).hasText(Pattern.compile("\\d+\\.\\d\\d packages/h"));
		assertThat(page.locator(".lead-time")).hasText(Pattern.compile("\\d+\\.\\d s"),
				new LocatorAssertions.HasTextOptions().setTimeout(15_000));
		page.evaluate("() => document.querySelector('tbody tr:first-child').ftdtKept = true");

		assertThat(page.locator("caption")).hasText(Pattern.compile("The latest 100 of \\d+ packages created, .*"),
				new LocatorAssertions.HasTextOptions().setTimeout(45_000));
		int createdFirst = check();
		// And as the run goes on: never more than 100 rows.
		for (int i = 0; i < 12; i++) {
			page.waitForTimeout(250);
			check();
		}
		assertTrue(check() > createdFirst, "the list follows the run");
		assertThat(page.locator("tbody tr[data-package='0']")).hasCount(0);
		page.setViewportSize(360, 700);
		assertEquals(0, page.evaluate(
				"() => document.documentElement.scrollWidth - document.documentElement.clientWidth"),
				"the page scrolls sideways at 360 px");
		// And the table fits, also with the longest content of a year-long run in every row.
		assertEquals(0, page.evaluate("() => { for (const row of document.querySelectorAll('tbody tr')) {"
				+ " row.cells[0].textContent = '525599'; row.cells[2].textContent = 'MultiProcessing01';"
				+ " row.querySelector('.percent').textContent = '100.0 %'; }"
				+ " const scroll = document.querySelector('.scroll'); return scroll.scrollWidth - scroll.clientWidth; }"),
				"the table does not fit at 360 px");

		assertEquals(HttpStatus.OK, http.postForEntity("/api/simulation/stop", null, String.class).getStatusCode());

		assertThat(state).containsText("Package tracking is available while a run is active.");
		assertThat(page.locator("table, .statistics")).hasCount(0);
		assertEquals(true, page.evaluate("window.ftdtMarker"), "the page was never reloaded");
	}

	/** Checks what the view shows right now and returns the number of packages created. */
	@SuppressWarnings("unchecked")
	private int check() {
		Map<String, Object> result = (Map<String, Object>) page.evaluate(CHECK);
		assertEquals("", result.get("wrong"));
		assertEquals(100, ((Number) result.get("rows")).intValue());
		return ((Number) result.get("created")).intValue();
	}

	private void start() {
		HttpHeaders headers = new HttpHeaders();
		headers.setContentType(MediaType.APPLICATION_JSON);
		ResponseEntity<String> answer = http.postForEntity("/api/simulation/start", new HttpEntity<>(RUN, headers),
				String.class);
		assertEquals(HttpStatus.CREATED, answer.getStatusCode(), answer.getBody());
	}
}
