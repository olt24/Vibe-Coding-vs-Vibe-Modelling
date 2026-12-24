package com.SE.Vibe.Coding_Base;

import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;

import java.util.regex.Pattern;

import com.microsoft.playwright.APIResponse;
import com.microsoft.playwright.Locator;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.assertions.LocatorAssertions;
import com.microsoft.playwright.options.AriaRole;
import com.microsoft.playwright.options.BoundingBox;
import com.microsoft.playwright.options.RequestOptions;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;

/** SIM-10: the offer to open the results of a run that has ended. */
class RunEndedNoticeBrowserTest extends BrowserTest {

	private static final Pattern START_PAGE = Pattern.compile("^http://localhost:\\d+/$");

	@Test
	void offersOnTheStartPageTheResultsOfAStoppedRunAndOpensTheRightOnes() {
		page.navigate("/");
		assertThat(page.locator("app-machine-card")).hasCount(6);
		assertThat(notices(page)).hasCount(0);
		// Two runs of different lengths, so that their results can be told apart.
		startRun(60, 1);
		assertThat(page.locator("mat-toolbar .run-indicator")).containsText("Run 1 active");
		assertThat(notices(page)).hasCount(0);
		stopRun();

		assertThat(notices(page).locator(".ended")).hasText(new String[] { "Run 1 has ended." });
		assertThat(page).hasURL(START_PAGE);
		startRun(90, 1);
		stopRun();
		assertThat(notices(page).locator(".ended"))
				.hasText(new String[] { "Run 2 has ended.", "Run 1 has ended." });
		assertThat(page).hasURL(START_PAGE);

		// The older of the two, so that opening just the latest run would be noticed.
		action(page, 1, AriaRole.LINK, "Open results").click();

		assertThat(page).hasURL(Pattern.compile("/runs/1$"));
		assertThat(page.locator("app-run-detail h1")).hasText("Run 1");
		assertThat(page.locator("app-run-detail [data-result='expected']")).hasText("60");
		assertThat(notices(page).locator(".ended")).hasText(new String[] { "Run 2 has ended." });

		action(page, 2, AriaRole.BUTTON, "Dismiss").click();

		assertThat(notices(page)).hasCount(0);
		assertThat(page).hasURL(Pattern.compile("/runs/1$"));
		Assertions.assertTrue(pageErrors.isEmpty(), () -> "page errors: " + pageErrors);
	}

	@Test
	void showsARunThatReachesItsDurationToEveryPageWhereverItIs() {
		page.navigate("/tracking");
		Page other = page.context().newPage();
		other.onPageError(pageErrors::add);
		other.navigate("/simulation");
		assertThat(other.getByText("No run is active.")).isVisible();

		// One simulated minute at 500 times real time: it ends by itself.
		startRun(1, 500);

		for (Page each : new Page[] { page, other }) {
			assertThat(notices(each).locator(".ended")).hasText(new String[] { "Run 1 has ended." },
					new LocatorAssertions.HasTextOptions().setTimeout(15_000));
		}
		assertThat(page).hasURL(Pattern.compile("/tracking$"));
		assertThat(other).hasURL(Pattern.compile("/simulation$"));
		// Used in one page, it stays in the other.
		action(page, 1, AriaRole.BUTTON, "Dismiss").click();
		assertThat(notices(page)).hasCount(0);
		assertThat(notices(other)).hasCount(1);
		Assertions.assertTrue(pageErrors.isEmpty(), () -> "page errors: " + pageErrors);
	}

	@Test
	void staysInSightOnALongPageWithoutMovingOrHidingAnything() {
		page.setViewportSize(1280, 700);
		page.navigate("/");
		startRun(60, 1);
		stopRun();
		action(page, 1, AriaRole.LINK, "Open results").click();
		// The six charts make the page much longer than the window.
		assertThat(page.locator("app-run-detail .js-plotly-plot")).hasCount(6);
		Assertions.assertTrue(number("() => document.documentElement.scrollHeight") > 1400);
		BoundingBox heading = page.locator("app-run-detail h1").boundingBox();

		startRun(60, 1);
		stopRun();

		Locator notices = page.locator("app-run-ended-notices li");
		assertThat(notices).hasCount(1);
		Assertions.assertEquals(heading.y, page.locator("app-run-detail h1").boundingBox().y,
				"nothing above the notice has moved");
		for (String position : new String[] { "0", "document.documentElement.scrollHeight / 2",
				"document.documentElement.scrollHeight" }) {
			page.evaluate("() => window.scrollTo(0, " + position + ")");
			assertThat(notices).isInViewport();
			BoundingBox box = page.locator("app-run-ended-notices").boundingBox();
			Assertions.assertEquals(700, box.y + box.height, 2, "at the lower edge when scrolled to " + position);
		}
		// At the end of the page the view lies wholly above the notice.
		BoundingBox view = page.locator("main").boundingBox();
		Assertions.assertTrue(view.y + view.height <= page.locator("app-run-ended-notices").boundingBox().y + 1,
				"the end of the view is not hidden");

		// Many runs on a narrow screen: the notices take part of the window only.
		page.setViewportSize(390, 700);
		for (int i = 0; i < 12; i++) {
			startRun(60, 1);
			stopRun();
		}
		assertThat(notices).hasCount(13);
		BoundingBox many = page.locator("app-run-ended-notices").boundingBox();
		Assertions.assertTrue(many.height <= 350, () -> "the notices are " + many.height + " px high");
		Assertions.assertEquals(Boolean.TRUE, page.locator("app-run-ended-notices ul")
				.evaluate("list => list.scrollHeight > list.clientHeight"));
		page.waitForFunction("() => document.documentElement.scrollWidth <= 390");
		assertThat(notices.first().locator(".ended")).hasText("Run 14 has ended.");
		assertThat(notices.first()).isInViewport();
		Assertions.assertTrue(pageErrors.isEmpty(), () -> "page errors: " + pageErrors);
	}

	private static Locator notices(Page page) {
		return page.locator("app-run-ended-notices li");
	}

	private static Locator action(Page page, int run, AriaRole role, String name) {
		return page.locator("app-run-ended-notices li[data-run='" + run + "']")
				.getByRole(role, new Locator.GetByRoleOptions().setName(name));
	}

	private double number(String script) {
		return ((Number) page.evaluate(script)).doubleValue();
	}

	private void startRun(int minutes, int speed) {
		String body = """
				{"simulationDays": 0, "simulationHours": 0, "simulationMinutes": %d, "speedMultiplier": %d,
				 "packageGenerationInterval": 1.0, "machinePowerMultipliers": {"SortingLine01": 1.0,
				 "VacuumGripper02": 1.0, "ConveyorBelt01": 1.0, "VacuumGripper01": 1.0,
				 "MultiProcessing01": 1.0, "HighBay01": 1.0}}""".formatted(minutes, speed);
		APIResponse started = page.request().post("/api/simulation/start",
				RequestOptions.create().setHeader("Content-Type", "application/json").setData(body));
		Assertions.assertEquals(201, started.status(), started.text());
	}

	private void stopRun() {
		Assertions.assertEquals(200, page.request().post("/api/simulation/stop").status());
	}
}
