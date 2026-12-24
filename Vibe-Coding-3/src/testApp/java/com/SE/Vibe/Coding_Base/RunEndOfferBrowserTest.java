package com.SE.Vibe.Coding_Base;

import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.regex.Pattern;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.microsoft.playwright.APIResponse;
import com.microsoft.playwright.Locator;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.assertions.LocatorAssertions;
import com.microsoft.playwright.options.RequestOptions;

import org.junit.jupiter.api.Test;
import org.springframework.test.annotation.DirtiesContext;

/** SIM-10 in a real browser: the offer of a run's results when it ends, by a stop or at T. */
// The test stores runs.
@DirtiesContext
class RunEndOfferBrowserTest extends BrowserTest {

	@Test
	void everyOpenTabOffersTheResultsOfARunThatEndedAndOpensThemOnlyWhenAsked() {
		page.navigate(origin() + "/");
		assertThat(page.locator("app-machine-card")).hasCount(6);
		Page second = openWatchedPage();
		second.navigate(origin() + "/tracking");
		assertThat(second.locator("main h1")).hasText("Package tracking");
		assertThat(offers(page)).hasCount(0);
		assertThat(offers(second)).hasCount(0);

		// A run too long to end by itself, stopped while this tab is on the monitoring view.
		String stopped = start(150, 60, "1.0");
		assertThat(page.locator(".run-indicator")).isVisible();
		assertThat(offers(page)).hasCount(0);
		APIResponse response = page.request().post(origin() + "/api/simulation/stop");
		assertEquals(200, response.status(), response.text());

		assertThat(offer(page, stopped)).containsText("Run " + stopped + " has ended.");
		assertThat(offer(second, stopped)).containsText("Run " + stopped + " has ended.");
		assertThat(page).hasURL(origin() + "/");
		assertThat(second).hasURL(origin() + "/tracking");

		// A second run ends by itself at T: it gets its own notice, above the first, which stays.
		String ended = start(10, 500, "2.0");
		LocatorAssertions.ContainsTextOptions patient = new LocatorAssertions.ContainsTextOptions().setTimeout(20_000);
		for (Page tab : new Page[] { page, second }) {
			assertThat(offer(tab, ended)).containsText("Run " + ended + " has ended.", patient);
			assertThat(offers(tab)).hasCount(2);
			assertThat(offers(tab).first()).hasAttribute("data-run", ended);
		}
		assertThat(page).hasURL(origin() + "/");
		assertThat(second).hasURL(origin() + "/tracking");

		// In a narrow window the notices are in sight and fit, and nothing scrolls sideways.
		page.setViewportSize(390, 780);
		page.waitForFunction("() => document.documentElement.scrollWidth === document.documentElement.clientWidth");
		assertEquals(true, page.evaluate("() => [...document.querySelectorAll('app-run-end-offers li, "
				+ "app-run-end-offers .open, app-run-end-offers .dismiss')].every(e => {"
				+ " const box = e.getBoundingClientRect(); return box.left >= 0 && box.right <= window.innerWidth"
				+ " && box.top >= 0 && box.bottom <= window.innerHeight; })"));
		page.setViewportSize(1280, 720);

		// They stay on another view, reached without reloading.
		page.locator("nav a[href='/runs']").click();
		assertThat(page.locator("main h1")).hasText("Runs");
		assertThat(offers(page)).hasCount(2);

		// The offer of the stopped run opens exactly its results, and only its notice goes.
		offer(page, stopped).locator("a.open").click();
		assertThat(page).hasURL(origin() + "/runs/" + stopped);
		assertThat(page.locator("app-run-view h1")).hasText("Run " + stopped);
		assertThat(page.locator("app-run-view dd[data-field=interval]")).hasText("1.0 min");
		assertThat(page.locator("app-run-view dd[data-field=duration]")).containsText("(150 min)");
		assertThat(page.locator("app-run-results .machines tbody tr")).hasCount(6);
		assertThat(offers(page)).hasCount(1);
		assertThat(offers(page).first()).hasAttribute("data-run", ended);

		// The other tab has its own notices. Dismissing one there changes nothing else.
		assertThat(offers(second)).hasCount(2);
		offer(second, ended).locator("button.dismiss").click();
		assertThat(offers(second)).hasCount(1);
		assertThat(offers(second).first()).hasAttribute("data-run", stopped);
		assertThat(second).hasURL(origin() + "/tracking");
		assertThat(offers(page)).hasCount(1);

		// A page opened after the runs ended offers nothing.
		Page later = openWatchedPage();
		later.navigate(origin() + "/simulation");
		assertThat(later.locator("main h1")).hasText("Simulation");
		assertThat(later.locator("[data-field=simulated-duration]")).hasText(Pattern.compile("^T = 150 min$"));
		assertThat(later.locator(".ended")).containsText("Run " + ended + " has ended");
		assertThat(offers(later)).hasCount(0);

		assertNothingWentWrong();
	}

	private static Locator offers(Page tab) {
		return tab.locator("app-run-end-offers li");
	}

	private static Locator offer(Page tab, String runId) {
		return tab.locator("app-run-end-offers li[data-run='" + runId + "']");
	}

	private String start(int minutes, int speed, String interval) {
		StringBuilder multipliers = new StringBuilder();
		for (Machine machine : Machine.values()) {
			multipliers.append(multipliers.length() == 0 ? "" : ",").append('"').append(machine.machineName())
					.append("\":1.0");
		}
		String body = "{\"simulationDays\":0,\"simulationHours\":0,\"simulationMinutes\":" + minutes
				+ ",\"speedMultiplier\":" + speed + ",\"packageGenerationInterval\":" + interval
				+ ",\"machinePowerMultipliers\":{" + multipliers + "}}";
		APIResponse response = page.request().post(origin() + "/api/simulation/start",
				RequestOptions.create().setHeader("Content-Type", "application/json").setData(body));
		assertEquals(201, response.status(), response.text());
		return response.text().replaceAll("\\D", "");
	}
}
