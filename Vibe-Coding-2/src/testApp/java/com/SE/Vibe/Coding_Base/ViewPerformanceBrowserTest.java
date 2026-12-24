package com.SE.Vibe.Coding_Base;

import static org.assertj.core.api.Assertions.assertThat;

import java.nio.file.Path;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.time.Duration;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.function.Consumer;

import com.SE.Vibe.Coding_Base.config.DatabaseProperties;
import com.SE.Vibe.Coding_Base.persistence.SyntheticRuns;
import com.microsoft.playwright.Locator;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.options.AriaRole;
import com.microsoft.playwright.options.WaitForSelectorState;
import com.microsoft.playwright.options.WaitUntilState;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;

/**
 * PER-5: every view is usable within 3 s of being opened, with 20,000 stored runs
 * in a database file, one of them of 365 days with 525,600 package records. Each
 * view is opened with nothing cached. Its time runs from the navigation until its
 * main content is shown and an interaction with it has had its effect, which a page
 * that is still busy drawing would answer late.
 */
class ViewPerformanceBrowserTest extends BrowserTest {

	private static final Logger log = LoggerFactory.getLogger(ViewPerformanceBrowserTest.class);

	private static final Duration LIMIT = Duration.ofSeconds(3);
	/** Long enough to learn how slow a view is that misses the limit. */
	private static final double PATIENCE_MILLIS = 60_000;

	private static final int RUNS = 20_000;
	private static final int PAGE_SIZE = 50;

	/** Removed after the application, and with it the database, has closed. */
	@TempDir
	static Path directory;

	@Autowired
	private DatabaseProperties database;

	private final Map<String, Long> millis = new LinkedHashMap<>();

	@DynamicPropertySource
	static void databaseInAFile(DynamicPropertyRegistry registry) {
		registry.add("ftdt.db.url", () -> "jdbc:h2:file:" + directory.toAbsolutePath().toString().replace('\\', '/')
				+ "/ftdt;DB_CLOSE_ON_EXIT=FALSE");
	}

	@Test
	void everyViewIsUsableWithin3SecondsWith20000StoredRuns() throws SQLException {
		seed();
		long year = RUNS;
		long ordinary = RUNS - 1;
		int lastPage = RUNS / PAGE_SIZE;

		measure("/", "/", view -> {
			shown(view.locator("app-machine-card .state-text").nth(5));
			waitFor(view, "() => document.querySelectorAll('app-machine-card .js-plotly-plot').length === 6");
			view.locator("app-machine-card").first().getByRole(AriaRole.BUTTON).click();
			shown(view.getByRole(AriaRole.DIALOG));
		});
		measure("/simulation", "/simulation", view -> {
			shown(view.getByText("No run is active."));
			view.getByLabel("Speed multiplier s").fill("60");
			shown(view.getByText("0:02:30"));
		});
		measure("/tracking", "/tracking", view -> {
			shown(view.locator("app-tracking .unavailable"));
			view.getByRole(AriaRole.LINK, new Page.GetByRoleOptions().setName("Simulation").setExact(true)).click();
			shown(view.locator("app-simulation form"));
		});
		measure("/runs", "/runs, the first page", view -> {
			rows(view, PAGE_SIZE);
			shown(view.getByText("20000 runs, newest first."));
			view.getByRole(AriaRole.LINK, new Page.GetByRoleOptions().setName("Older")).click();
			shown(view.getByText("Page 2 of " + lastPage));
		});
		measure("/runs?page=" + lastPage, "/runs, the last page", view -> {
			rows(view, PAGE_SIZE);
			view.getByRole(AriaRole.LINK, new Page.GetByRoleOptions().setName("Newer")).click();
			shown(view.getByText("Page " + (lastPage - 1) + " of " + lastPage));
		});
		measure("/runs/compare", "/runs/compare", view -> {
			waitFor(view, "() => document.querySelectorAll('app-run-comparison thead th[data-run]').length === 3");
			view.locator("app-run-comparison thead th[data-run] a").first().click();
			shown(view.locator("app-run-detail .parameters"));
		});
		measure("/runs/" + ordinary, "/runs/<id>", this::runIsUsable);
		measure("/runs/" + year, "/runs/<id> of 365 days", view -> {
			runIsUsable(view);
			assertThat(view.locator("app-run-detail [data-result='generated']").textContent()).isEqualTo("525600");
		});

		log.info("Measured on {} processors", Runtime.getRuntime().availableProcessors());
		millis.forEach((view, taken) -> log.info("Usable after {} ms: {}", taken, view));
		assertThat(pageErrors).isEmpty();
		assertThat(millis).hasSize(8);
		assertThat(millis.entrySet()).as("views usable only after %s", LIMIT)
				.filteredOn(view -> view.getValue() > LIMIT.toMillis())
				.isEmpty();
	}

	/** 19,999 ordinary runs and, as the newest, the run of 365 days. */
	private void seed() throws SQLException {
		long begun = System.nanoTime();
		try (Connection connection = DriverManager.getConnection(database.getUrl(), database.getUsername(),
				database.getPassword())) {
			SyntheticRuns.insert(connection, RUNS - 1, 21);
			SyntheticRuns.insertYear(connection, 21);
		}
		log.info("Stored {} runs in {} ms", RUNS, Duration.ofNanos(System.nanoTime() - begun).toMillis());
	}

	private void measure(String address, String name, Consumer<Page> use) {
		Page view = freshPage();
		view.setDefaultTimeout(PATIENCE_MILLIS);
		long begun = System.nanoTime();
		view.navigate(address, new Page.NavigateOptions().setWaitUntil(WaitUntilState.COMMIT));
		use.accept(view);
		millis.put(name, Duration.ofNanos(System.nanoTime() - begun).toMillis());
		view.close();
	}

	/** A run with its results, every chart drawn, and the panel of suggestions. */
	private void runIsUsable(Page view) {
		waitFor(view, "() => [...document.querySelectorAll('app-run-results figure')]"
				+ ".filter(figure => figure.querySelector('.barlayer .point')).length === 6");
		Locator panel = view.locator("app-run-optimization");
		Locator box = panel.getByRole(AriaRole.CHECKBOX,
				new Locator.GetByRoleOptions().setName("Package generation interval g"));
		box.check();
		assertThat(box.isChecked()).isTrue();
	}

	private static void rows(Page view, int count) {
		waitFor(view, "() => document.querySelectorAll('app-run-list tbody tr').length === " + count);
	}

	private static void shown(Locator locator) {
		locator.waitFor(new Locator.WaitForOptions().setState(WaitForSelectorState.VISIBLE));
	}

	/** Looks at every frame, with the page's timeout. */
	private static void waitFor(Page view, String condition) {
		view.waitForFunction(condition);
	}
}
