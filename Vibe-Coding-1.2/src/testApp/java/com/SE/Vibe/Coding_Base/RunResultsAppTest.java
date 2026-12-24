package com.SE.Vibe.Coding_Base;

import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertEquals;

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

/** The page of a run in a real browser: its results, charts drawn by Plotly and the table per machine. */
@Timeout(120)
@SpringBootTest(webEnvironment = WebEnvironment.RANDOM_PORT, properties = {
		"ftdt.mqtt.enabled=false",
		"ftdt.db.url=jdbc:h2:mem:testapp-run-results"
})
class RunResultsAppTest {

	/** The parameters of AC-4, at s = 500: the 60 simulated minutes take 7.2 s. */
	private static final String RUN = "{\"simulationDays\":0,\"simulationHours\":1,\"simulationMinutes\":0,"
			+ "\"speedMultiplier\":500,\"packageGenerationInterval\":1.5,\"machinePowerMultipliers\":"
			+ "{\"SortingLine01\":1.0,\"VacuumGripper02\":1.0,\"ConveyorBelt01\":1.0,\"VacuumGripper01\":1.0,"
			+ "\"MultiProcessing01\":1.0,\"HighBay01\":1.0}}";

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
	void aFinishedRunShowsItsResultsSixDrawnChartsAndTheTableAsSoonAsItEnds() {
		long id = start();
		page.navigate(url("/runs/" + id));
		assertThat(page.locator(".state")).containsText("This run is going on. Its results appear here when it ends.");
		assertThat(page.locator("app-run-results")).hasCount(0);
		page.evaluate("window.ftdtMarker = true");

		// Nothing is done: the page follows the run to its end.
		assertThat(page.locator("app-run-results")).hasCount(1,
				new LocatorAssertions.HasCountOptions().setTimeout(30_000));

		assertThat(page.locator(".state")).hasCount(0);
		assertEquals(true, page.evaluate("window.ftdtMarker"), "the page was never reloaded");
		assertResults();
		assertSixCharts();
		assertReadableCharts();

		// The same by its address, as when opened from the list.
		page.navigate(url("/runs/" + id));
		assertResults();
		assertSixCharts();

		page.setViewportSize(360, 700);
		assertThat(page.locator(".js-plotly-plot")).hasCount(6);
		page.waitForFunction("() => [...document.querySelectorAll('.js-plotly-plot svg.main-svg')]"
				+ ".every(svg => svg.getBoundingClientRect().width <= document.documentElement.clientWidth)");
		assertEquals(0, page.evaluate("() => document.documentElement.scrollWidth"
				+ " - document.documentElement.clientWidth"), "the page scrolls sideways at 360 px");
		assertReadableCharts();
		assertEquals(0, page.evaluate("() => { const box = document.querySelector('.machines').parentElement;"
				+ " return box.scrollWidth - box.clientWidth }"), "the table per machine is cut off at 360 px");
		// Neighbouring headings keep apart, and the heading of the names stands above the names.
		assertThat(page.locator(".machines thead th").first()).hasCSS("text-align", "left");
		assertEquals(true, page.evaluate("() => { const texts = [...document.querySelectorAll('.machines thead th')]"
				+ ".slice(1).map(cell => { const range = document.createRange(); range.selectNodeContents(cell);"
				+ " return range.getBoundingClientRect() });"
				+ " return texts.every((box, i) => i === 0 || box.left - texts[i - 1].right >= 3) }"),
				"headings of the table run into each other at 360 px");

		page.navigate(url("/runs/999999"));
		assertThat(page.locator("h1")).hasText("Run not found");
		assertThat(page.locator("app-run-results, .js-plotly-plot, table")).hasCount(0);
	}

	private void assertResults() {
		assertThat(page.locator(".figures .expected")).hasText("40");
		assertThat(page.locator(".figures .generated")).hasText("36");
		assertThat(page.locator(".figures .completed")).hasText("33");
		assertThat(page.locator(".real-throughput")).hasText("36.00 packages/h");
		assertThat(page.locator(".real-time")).hasText("1.67 min");
		assertThat(page.locator(".total-energy")).hasText(Pattern.compile("29\\d\\.\\d\\d Wh"));
		assertThat(page.locator(".lead-time")).hasText(Pattern.compile("\\d+\\.\\d\\d s"));
		assertThat(page.locator(".hours li")).hasText(new String[] { "Hour 0: 36" });
		assertThat(page.locator(".machines tbody tr")).hasCount(6);
		assertThat(page.locator(".machines tbody th")).hasText(new String[] { "SortingLine01", "VacuumGripper02",
				"ConveyorBelt01", "VacuumGripper01", "MultiProcessing01", "HighBay01" });
		assertThat(page.locator(".machines tbody tr").first().locator("td.share"))
				.hasText(Pattern.compile("\\d+\\.\\d\\d"));
		assertThat(page.locator(".most-overheated"))
				.hasText("Most overheating events: VacuumGripper01, with 2 overheating events.");
	}

	/** Each chart is really drawn by Plotly, with bars, and holds the values of this run. */
	@SuppressWarnings("unchecked")
	private void assertSixCharts() {
		assertThat(page.locator(".charts .js-plotly-plot")).hasCount(6);
		for (String chart : List.of("overheating", "per-hour", "throughput", "time", "energy-series",
				"energy-machines")) {
			Locator figure = page.locator("figure[data-chart='" + chart + "']");
			assertThat(figure.locator(".barlayer .point path").first()).isAttached();
			assertThat(figure.locator("svg.main-svg").first()).isVisible();
		}
		Map<String, Object> drawn = (Map<String, Object>) page.evaluate("() => Object.fromEntries("
				+ "[...document.querySelectorAll('.charts figure')].map(figure => [figure.dataset.chart, {"
				+ " values: figure.querySelector('.js-plotly-plot').data[0].y.length,"
				+ " bars: figure.querySelectorAll('.barlayer .point').length }]))");
		Map<String, Integer> expected = Map.of("overheating", 6, "per-hour", 1, "throughput", 2, "time", 2,
				"energy-series", 60, "energy-machines", 6);
		expected.forEach((chart, count) -> {
			Map<String, Object> of = (Map<String, Object>) drawn.get(chart);
			assertEquals(count, of.get("values"), chart);
			assertEquals(count, of.get("bars"), chart + " draws a bar for every value, also a zero one");
		});
		assertThat(page.locator("figure[data-chart='energy-series'] figcaption"))
				.hasText("Total energy in each simulated minute");
		assertThat(page.locator("figure[data-chart='energy-series'] .xtitle")).hasText("Simulated minute");
	}

	/** No label of an axis is cut off, and what counts hours, events or packages is a whole number. */
	private void assertReadableCharts() {
		// Plotly redraws on its own after a change of the window.
		page.waitForTimeout(500);
		assertEquals(List.of(), page.evaluate("() => [...document.querySelectorAll('.charts figure')].flatMap("
				+ "figure => { const box = figure.querySelector('svg.main-svg').getBoundingClientRect();"
				+ " return [...figure.querySelectorAll('.xtick text, .ytick text, .xtitle, .ytitle')].filter(label => {"
				+ " const at = label.getBoundingClientRect(); return at.left < box.left - 0.5 || at.right > box.right + 0.5"
				+ " || at.top < box.top - 0.5 || at.bottom > box.bottom + 0.5 })"
				+ ".map(label => figure.dataset.chart + ': ' + label.textContent) })"), "labels cut off");
		for (String axis : List.of("overheating .ytick", "per-hour .ytick", "per-hour .xtick",
				"energy-series .xtick")) {
			String[] chartAndTicks = axis.split(" ");
			List<String> ticks = page.locator("figure[data-chart='" + chartAndTicks[0] + "'] " + chartAndTicks[1])
					.allTextContents();
			assertEquals(List.of(), ticks.stream().filter(tick -> !tick.matches("[0-9,]+k?")).toList(),
					"not whole numbers: " + axis + " " + ticks);
		}
	}

	private long start() {
		HttpHeaders headers = new HttpHeaders();
		headers.setContentType(MediaType.APPLICATION_JSON);
		ResponseEntity<String> answer = http.postForEntity("/api/simulation/start", new HttpEntity<>(RUN, headers),
				String.class);
		assertEquals(HttpStatus.CREATED, answer.getStatusCode(), answer.getBody());
		return Long.parseLong(answer.getBody().replaceAll("\\D", ""));
	}

	private String url(String path) {
		return "http://localhost:" + port + path;
	}
}
