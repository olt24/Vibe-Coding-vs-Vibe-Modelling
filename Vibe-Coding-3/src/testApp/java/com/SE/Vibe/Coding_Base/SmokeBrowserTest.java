package com.SE.Vibe.Coding_Base;

import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.List;

import com.microsoft.playwright.Response;

import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;

/** Opens the built UI, with no credentials, at the start page and at a deep link. */
class SmokeBrowserTest extends BrowserTest {

	@ParameterizedTest
	@ValueSource(strings = { "/", "/no/such/view" })
	void showsTheShellAndTheMonitoringViewFromTheBackendAlone(String path) {
		Response response = page.navigate(origin() + path);

		assertEquals(200, response.status());
		assertThat(page).hasTitle("FT-DT");
		assertThat(page.locator("app-root mat-toolbar")).containsText("FT-DT");
		assertThat(page.locator("nav[aria-label=Main] a"))
				.containsText(new String[] { "Monitoring", "Simulation", "Tracking", "Runs" });
		assertThat(page.locator("app-monitoring h1")).hasText("Live twins");
		assertThat(page.locator("app-machine-card h2")).hasText(new String[] { "SortingLine01", "VacuumGripper02",
				"ConveyorBelt01", "VacuumGripper01", "MultiProcessing01", "HighBay01" });
		// All six charts are drawn by the real Plotly, loaded from the backend.
		assertThat(page.locator("app-machine-card .js-plotly-plot")).hasCount(6);
		assertThat(page).hasURL(origin() + path);
		// Wait for the icon font, so that its request is checked as well.
		page.waitForFunction("() => document.fonts.ready.then(() => document.fonts.check('14px FontAwesome'))");

		assertEquals(List.of("ws://localhost:" + port + "/ws"), webSockets);
		assertNothingWentWrong();
	}
}
