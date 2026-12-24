package com.SE.Vibe.Coding_Base;

import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.nio.file.Path;
import java.sql.SQLException;
import java.time.Duration;
import java.time.Instant;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Random;
import java.util.function.Consumer;
import java.util.regex.Pattern;

import com.SE.Vibe.Coding_Base.config.DatabaseProperties;
import com.SE.Vibe.Coding_Base.fixtures.SyntheticRunFixture;
import com.SE.Vibe.Coding_Base.persistence.Database;
import com.SE.Vibe.Coding_Base.simulation.engine.SimulationEngine;
import com.SE.Vibe.Coding_Base.simulation.run.RunParameters;
import com.SE.Vibe.Coding_Base.simulation.run.RunStore;
import com.microsoft.playwright.Browser;
import com.microsoft.playwright.BrowserContext;
import com.microsoft.playwright.Locator;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.Playwright;
import com.microsoft.playwright.options.AriaRole;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Timeout;
import org.junit.jupiter.api.io.TempDir;
import org.springframework.boot.builder.SpringApplicationBuilder;
import org.springframework.context.ConfigurableApplicationContext;

/**
 * PER-5: with 20,000 stored runs, and among them one of 365 days with 525,600 packages, every view is
 * usable within 3 s of being opened: its content is there and it has responded to the user. Each view is
 * opened in a new browser context, which has nothing cached, and the application has been started on the
 * filled database file, so that nothing of that is in memory either.
 * <p>
 * What a view shows is waited for with conditions tried at every frame ({@link #until}), which fail the test if
 * they never hold. Playwright's assertions are not used for it: they look again only after pauses that grow
 * to a second, which would add up to that to the time of a view ready between two looks; and asserting once
 * more what has been waited for takes half a second on the page of the largest run, on the clock.
 */
@Timeout(600)
class ViewSpeedAppTest {

	private static final int RUNS = 20_000;
	private static final double LIMIT_SECONDS = 3;
	/** Long enough to learn how long a view that is too slow really takes. */
	private static final double GIVE_UP_MILLIS = 60_000;

	private static final String YEAR = "{\"simulationDays\":365,\"simulationHours\":0,\"simulationMinutes\":0,"
			+ "\"speedMultiplier\":500,\"packageGenerationInterval\":1.0,\"machinePowerMultipliers\":"
			// Fast enough that every package is taken at once: one for every simulated minute.
			+ "{\"SortingLine01\":2.0,\"VacuumGripper02\":2.0,\"ConveyorBelt01\":2.0,\"VacuumGripper01\":2.0,"
			+ "\"MultiProcessing01\":2.0,\"HighBay01\":2.0}}";

	@TempDir
	Path directory;

	private final Map<String, Double> seconds = new LinkedHashMap<>();
	private final List<String> browserErrors = new ArrayList<>();
	private Browser browser;
	private String base;

	@Test
	void everyViewIsUsableWithin3SecondsWith20000StoredRuns() throws Exception {
		String url = "jdbc:h2:file:" + directory.resolve("runs").toAbsolutePath().toString().replace('\\', '/')
				+ ";DB_CLOSE_ON_EXIT=FALSE";
		long ordinary;
		long year;
		try (Database database = new Database(new DatabaseProperties(url, "sa", ""))) {
			List<Long> made = SyntheticRunFixture.insert(database, RUNS - 1, 21);
			ordinary = made.get(made.size() / 2);
			year = simulate(database, YEAR);
		}

		try (ConfigurableApplicationContext application = new SpringApplicationBuilder(VibeCodingBaseApplication.class)
				.run("--server.port=0", "--ftdt.mqtt.enabled=false", "--ftdt.db.url=" + url);
				Playwright playwright = Playwright.create()) {
			base = "http://localhost:" + application.getEnvironment().getProperty("local.server.port");
			browser = playwright.chromium().launch();

			// The largest run first: it meets a database that has read nothing yet.
			measure("the run of 365 days, first view after the start", "/runs/" + year, page -> run(page, year));
			measure("the run of 365 days", "/runs/" + year, page -> run(page, year));
			measure("a run", "/runs/" + ordinary, page -> run(page, ordinary));
			measure("monitoring", "/", this::monitoring);
			measure("simulation", "/simulation", this::simulation);
			measure("package tracking", "/tracking", this::tracking);
			measure("run list, first page", "/runs", page -> list(page, "Runs 1–50 of " + RUNS, "Older runs",
					"Runs 51–100 of " + RUNS));
			int last = (RUNS + 49) / 50;
			measure("run list, last page", "/runs?page=" + last, page -> list(page,
					"Runs " + ((last - 1) * 50 + 1) + "–" + RUNS + " of " + RUNS, "Newer runs",
					"Runs " + ((last - 2) * 50 + 1) + "–" + ((last - 1) * 50) + " of " + RUNS));
			measure("run comparison", "/runs/compare", this::comparison);
		}

		seconds.forEach((view, time) -> System.out.printf(Locale.ROOT, "PER5 %.2f s  %s%n", time, view));
		assertEquals(List.of(), browserErrors, "errors in the browser");
		assertEquals(9, seconds.size());
		List<String> tooSlow = seconds.entrySet().stream().filter(view -> view.getValue() > LIMIT_SECONDS)
				.map(view -> String.format(Locale.ROOT, "%s: %.2f s", view.getKey(), view.getValue())).toList();
		assertTrue(tooSlow.isEmpty(), "not usable within " + LIMIT_SECONDS + " s: " + tooSlow);
	}

	/** Opens the view in a browser that knows nothing yet, and takes the time until it has been used. */
	private void measure(String view, String path, Consumer<Page> untilUsed) {
		try (BrowserContext context = browser.newContext(new Browser.NewContextOptions().setViewportSize(1280, 800))) {
			Page page = context.newPage();
			page.setDefaultTimeout(GIVE_UP_MILLIS);
			page.onPageError(error -> browserErrors.add(view + ": " + error));
			page.onConsoleMessage(message -> {
				if ("error".equals(message.type())) {
					browserErrors.add(view + ": " + message.text());
				}
			});
			long begin = System.nanoTime();
			page.navigate(base + path);
			untilUsed.accept(page);
			seconds.put(view, (System.nanoTime() - begin) / 1e9);
		}
	}

	/** Waits until the condition, a JavaScript function of the argument, holds; it is tried at every frame. */
	private static void until(Page page, String condition, Object argument) {
		page.waitForFunction(condition, argument, new Page.WaitForFunctionOptions().setTimeout(GIVE_UP_MILLIS));
	}

	private static void shows(Page page, String selector, int count) {
		until(page, "([selector, count]) => document.querySelectorAll(selector).length === count",
				List.of(selector, count));
	}

	private static void reads(Page page, String selector, String text) {
		until(page, "([selector, text]) => document.querySelector(selector)?.textContent"
				+ ".replace(/\\s+/g, ' ').trim() === text", List.of(selector, text));
	}

	private static void contains(Page page, String selector, String text) {
		until(page, "([selector, text]) => !!document.querySelector(selector)?.textContent.includes(text)",
				List.of(selector, text));
	}

	/** The run's name, parameters, results, table and six drawn charts; then a value is ticked in the panel. */
	private void run(Page page, long id) {
		reads(page, "h1", "Run " + id);
		shows(page, ".multipliers dd", 6);
		shows(page, ".machines tbody tr", 6);
		shows(page, ".charts .js-plotly-plot", 6);
		List<String> charts = List.of("overheating", "per-hour", "throughput", "time", "energy-series",
				"energy-machines");
		until(page, "(charts) => charts.every((chart) => document.querySelector("
				+ "`figure[data-chart='${chart}'] .barlayer .point path`))", charts);
		Locator g = page.getByRole(AriaRole.CHECKBOX, new Page.GetByRoleOptions().setName("g").setExact(true));
		g.check();
		assertThat(g).isChecked();
	}

	/** The six machines; then one is chosen and its details open. */
	private void monitoring(Page page) {
		reads(page, "h1", "Monitoring");
		shows(page, "app-machine-card", 6);
		assertThat(page.locator("app-line-schematic svg")).isVisible();
		page.getByRole(AriaRole.BUTTON, new Page.GetByRoleOptions().setName("HighBay01").setExact(true)).first()
				.click();
		contains(page, "mat-dialog-container", "HighBay01");
	}

	/** The form with the defaults and the run beside it; then a value is typed and the form answers. */
	private void simulation(Page page) {
		reads(page, ".progress .state", "No run is active.");
		reads(page, ".real-duration", "1:15:00");
		page.getByLabel("Speed multiplier s", new Page.GetByLabelOptions().setExact(true)).fill("3");
		reads(page, ".real-duration", "0:50:00");
	}

	/** What the view says without a run; then a link of the navigation is followed. */
	private void tracking(Page page) {
		reads(page, "h1", "Package tracking");
		contains(page, "main", "Package tracking is available while a run is active.");
		page.getByRole(AriaRole.LINK, new Page.GetByRoleOptions().setName("Simulation").setExact(true)).click();
		reads(page, "h1", "Simulation");
	}

	/** A page of the list with its 50 runs; then the neighbouring page is opened. */
	private void list(Page page, String caption, String turn, String turned) {
		reads(page, "caption", caption + ", newest first");
		assertThat(page.locator("table.list tbody tr").first()).isVisible();
		page.getByRole(AriaRole.LINK, new Page.GetByRoleOptions().setName(turn)).click();
		reads(page, "caption", turned + ", newest first");
	}

	/** The three newest runs side by side; then one of them is opened. */
	private void comparison(Page page) {
		shows(page, "table.comparison thead th[data-run]", 3);
		// The oldest of the three: a run like any other, not the one of 365 days.
		Locator link = page.locator("table.comparison thead th[data-run] a").nth(2);
		String name = link.textContent().trim();
		link.click();
		reads(page, "h1", name);
		assertThat(page).hasURL(Pattern.compile(".*/runs/[0-9]+$"));
	}

	/** Computes a run to its end with the engine and stores it with the real store. */
	private static long simulate(Database database, String json) throws SQLException {
		RunParameters parameters = RunParameters.parse(json);
		RunStore store = new RunStore(database);
		Instant started = Instant.parse("2026-11-27T10:00:00Z");
		long id = store.create(parameters, started);
		SimulationEngine engine = new SimulationEngine(parameters.toEngineParameters(), new Random(1));
		engine.advanceTo(parameters.durationMinutes() * 60_000_000L);
		long millis = parameters.durationMinutes() * 60_000L / parameters.speedMultiplier();
		store.finish(id, started.plus(Duration.ofMillis(millis)), millis, engine.results(), engine.packages());
		assertEquals(parameters.durationMinutes(), engine.packages().size());
		return id;
	}
}
