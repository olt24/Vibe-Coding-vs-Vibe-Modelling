package com.SE.Vibe.Coding_Base;

import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.sql.SQLException;
import java.time.Duration;
import java.util.function.Consumer;
import java.util.stream.Stream;

import com.SE.Vibe.Coding_Base.config.DatabaseProperties;
import com.SE.Vibe.Coding_Base.optimization.SyntheticRuns;
import com.SE.Vibe.Coding_Base.persistence.Database;
import com.microsoft.playwright.Locator;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.options.AriaRole;
import com.microsoft.playwright.options.WaitUntilState;

import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.MethodSource;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;

/**
 * PER-5: with 20,000 stored runs every view is usable within 3 s of opening it. The runs, and one of 365
 * days with 525,600 package records besides, are written to a database file, which is closed before the
 * application opens it: the application has none of them in memory.
 *
 * <p>Each view is opened in a browser context of its own, with nothing cached. It is usable once its main
 * content is visible and something the user can do there has had its effect: a view that has drawn but
 * does not react does not pass. The time runs from the start of the navigation, and each is printed.
 */
@DirtiesContext
class ViewPerformanceBrowserTest extends BrowserTest {

	private static final Duration LIMIT = Duration.ofSeconds(3);

	private static final int SYNTHETIC_RUNS = 20_000;
	/** The year-long run is stored last, so it is the newest. */
	private static final int YEAR_LONG_RUN = SYNTHETIC_RUNS + 1;
	private static final int PAGES = (YEAR_LONG_RUN + 49) / 50;

	private static Path directory;

	/** Runs before the application starts. */
	@DynamicPropertySource
	static void storeTheRunsInAFile(DynamicPropertyRegistry registry) throws IOException, SQLException {
		directory = Files.createTempDirectory("ftdt-per5-");
		String url = "jdbc:h2:file:" + directory.resolve("ftdt").toAbsolutePath().toString().replace('\\', '/')
				+ ";DB_CLOSE_ON_EXIT=FALSE";
		DatabaseProperties properties = new DatabaseProperties();
		properties.setUrl(url);
		try (Database database = new Database(properties)) {
			SyntheticRuns.insert(database, SYNTHETIC_RUNS, 17);
			assertEquals(YEAR_LONG_RUN, SyntheticRuns.insertYearLongRun(database));
		}
		registry.add("ftdt.db.url", () -> url);
	}

	/** The database may still be open while the application ends; what cannot go now goes at the end. */
	@AfterAll
	static void removeTheDatabase() throws IOException {
		try (Stream<Path> files = Files.walk(directory)) {
			files.sorted(java.util.Comparator.reverseOrder()).forEach(path -> {
				if (!path.toFile().delete()) {
					path.toFile().deleteOnExit();
				}
			});
		}
	}

	/** What shows that a view is usable: its main content, and the effect of something done in it. */
	record View(String path, Consumer<Page> mainContent, Consumer<Page> interaction) {

		@Override
		public String toString() {
			return path;
		}
	}

	/** The year-long run first: it asks the most of an application that has only just started. */
	static Stream<View> views() {
		return Stream.of(run(YEAR_LONG_RUN),
				new View("/", page -> {
					assertThat(page.locator("app-machine-card .js-plotly-plot")).hasCount(6);
					assertThat(page.locator("app-schematic svg").first()).isVisible();
				}, page -> {
					page.locator("app-machine-card button.details").first().click();
					assertThat(page.locator("mat-dialog-container h2")).hasText("SortingLine01");
				}),
				new View("/simulation", page -> assertThat(page.locator("app-simulation button.start")).isEnabled(),
						page -> {
							page.locator("app-simulation input[name=speed]").fill("60");
							assertThat(page.locator("[data-field=real-duration]")).containsText("0:02:30");
						}),
				new View("/tracking", page -> assertThat(page.locator("app-tracking h1")).hasText("Package tracking"),
						page -> {
							link(page, "Simulation").click();
							assertThat(page.locator("app-simulation h1")).hasText("Simulation");
						}),
				new View("/runs", page -> {
					assertThat(page.locator("app-run-list tbody tr")).hasCount(50);
					assertThat(page.locator("app-run-list .position")).containsText("Page 1 of " + PAGES);
				}, page -> {
					page.locator("app-run-list a.older").click();
					assertThat(page.locator("app-run-list .position")).containsText("Page 2 of " + PAGES);
				}),
				new View("/runs?page=" + PAGES, page -> {
					assertThat(page.locator("app-run-list tbody tr")).hasCount(YEAR_LONG_RUN - (PAGES - 1) * 50);
					assertThat(page.locator("app-run-list tbody tr").last().locator("a")).hasText("Run 1");
				}, page -> {
					page.locator("app-run-list a.newer").click();
					assertThat(page.locator("app-run-list .position")).containsText("Page " + (PAGES - 1) + " of ");
				}),
				new View("/runs/compare",
						page -> assertThat(page.locator("app-run-comparison thead th").filter(
								new Locator.FilterOptions().setHasText("Run "))).hasCount(3),
						page -> {
							page.locator("app-run-comparison .back a").click();
							assertThat(page.locator("app-run-list tbody tr")).hasCount(50);
						}),
				run(1));
	}

	/** A run with its results, its six charts and its optimization panel. */
	private static View run(int id) {
		return new View("/runs/" + id, page -> {
			assertThat(page.locator("app-run-view h1")).hasText("Run " + id);
			assertThat(page.locator("app-run-results .js-plotly-plot")).hasCount(6);
			assertThat(page.locator("app-run-results .machines tbody tr")).hasCount(6);
			assertThat(page.locator("app-run-optimization button.request")).isEnabled();
		}, page -> {
			page.locator("app-run-optimization mat-checkbox[data-keep=g] label").click();
			assertThat(page.locator("app-run-optimization mat-checkbox[data-keep=g] input")).isChecked();
		});
	}

	private static Locator link(Page page, String name) {
		return page.getByRole(AriaRole.LINK, new Page.GetByRoleOptions().setName(name).setExact(true));
	}

	@ParameterizedTest
	@MethodSource("views")
	void theViewIsUsableWithinThreeSecondsOfOpeningIt(View view) {
		long started = System.nanoTime();
		page.navigate(origin() + view.path(), new Page.NavigateOptions().setWaitUntil(WaitUntilState.COMMIT));
		view.mainContent().accept(page);
		view.interaction().accept(page);
		Duration took = Duration.ofNanos(System.nanoTime() - started);

		System.out.println("PER-5: " + view.path() + " usable after " + took.toMillis() + " ms");
		assertTrue(took.compareTo(LIMIT) <= 0, view.path() + " took " + took.toMillis() + " ms");
		assertNothingWentWrong();
	}
}
