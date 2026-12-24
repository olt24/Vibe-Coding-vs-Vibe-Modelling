package com.SE.Vibe.Coding_Base;

import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;

import java.io.IOException;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.regex.Pattern;

import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.microsoft.playwright.APIResponse;
import com.microsoft.playwright.Locator;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.Response;
import com.microsoft.playwright.options.AriaRole;
import com.microsoft.playwright.options.RequestOptions;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;

/** AC-9 from the view of a stored run to a run started with a suggestion. */
class OptimizationBrowserTest extends BrowserTest {

	private static final String INTERVAL = "Package generation interval g";

	private static final List<String> MACHINES = List.of("SortingLine01", "VacuumGripper02", "ConveyorBelt01",
			"VacuumGripper01", "MultiProcessing01", "HighBay01");

	/** The goals as the page names them and as the backend does. */
	private static final String[][] GOALS = { { "Most packages per hour", "MAX_PACKAGES_PER_HOUR" },
			{ "Least energy per hour", "MIN_ENERGY_PER_HOUR" },
			{ "Least energy per package", "MIN_ENERGY_PER_PACKAGE" } };

	private final ObjectMapper json = new ObjectMapper().enable(DeserializationFeature.USE_BIG_DECIMAL_FOR_FLOATS);

	@Test
	void suggestsForAStoredRunShowsEachGoalAndStartsARunWithACopiedSuggestion() throws IOException {
		page.navigate("/");
		// Run 1: parts of T, s and g unlike the defaults of the form, and a different m for each machine.
		String first = body(1, 2, 3, 400, "3.5", "1.1", "1.2", "1.3", "1.4", "1.5", "1.6");
		startRun(first);
		stopRun();
		// More runs, which end by themselves, so that the goals have something to tell apart.
		for (String[] other : new String[][] { { "1.0", "2.0" }, { "5.0", "0.5" }, { "2.0", "0.8" },
				{ "4.0", "1.7" }, { "1.5", "1.0" } }) {
			String m = other[1];
			startRun(body(0, 1, 0, 500, other[0], m, m, m, m, m, m));
			stopRun();
		}
		List<String> optimizations = new ArrayList<>();
		page.onRequest(request -> {
			if (request.url().endsWith("/optimize")) {
				optimizations.add(request.postData());
			}
		});

		page.navigate("/runs/1");
		Locator panel = page.locator("app-run-optimization");
		assertThat(panel.getByRole(AriaRole.CHECKBOX)).hasCount(7);
		assertThat(panel.getByRole(AriaRole.RADIO)).hasCount(0);
		panel.getByRole(AriaRole.CHECKBOX, new Locator.GetByRoleOptions().setName(INTERVAL)).check();
		Response response = page.waitForResponse("**/api/runs/1/optimize",
				() -> panel.getByRole(AriaRole.BUTTON, new Locator.GetByRoleOptions().setName("Suggest parameters"))
						.click());
		Assertions.assertEquals(200, response.status());
		JsonNode suggestions = json.readTree(response.text()).get("suggestions");

		assertThat(panel.locator(".kept")).hasText("Kept at this run's value: g.");
		Locator rows = panel.locator("table.suggested tbody tr");
		JsonNode run = json.readTree(first);
		for (int i = 0; i < GOALS.length; i++) {
			panel.getByRole(AriaRole.RADIO, new Locator.GetByRoleOptions().setName(GOALS[i][0])).check();
			JsonNode suggestion = suggestions.get(i);
			Assertions.assertEquals(GOALS[i][1], suggestion.get("goal").textValue());
			// g was kept, so only the six multipliers are listed.
			assertThat(rows.locator("th")).hasText(MACHINES.stream().map(name -> "m of " + name).toArray(String[]::new));
			assertThat(rows.locator("td.current"))
					.hasText(new String[] { "1.1", "1.2", "1.3", "1.4", "1.5", "1.6" });
			String[] suggested = MACHINES.stream()
					.map(name -> multiplier(suggestion, name).setScale(1).toPlainString())
					.toArray(String[]::new);
			assertThat(rows.locator("td.value")).hasText(suggested);
			for (String value : suggested) {
				BigDecimal m = new BigDecimal(value);
				Assertions.assertTrue(m.compareTo(new BigDecimal("0.5")) >= 0
						&& m.compareTo(new BigDecimal("2.0")) <= 0 && m.scale() == 1, value);
			}
			assertThat(panel.locator("[data-prediction='packages']"))
					.hasText(String.format(java.util.Locale.ROOT, "%.2f",
							suggestion.get("predictions").get("packagesPerHour").doubleValue()));
		}
		Assertions.assertEquals(1, optimizations.size(), () -> "requests: " + optimizations);
		Assertions.assertEquals(json.readTree("{\"fixG\":true,\"fixedMachines\":[]}"),
				json.readTree(optimizations.get(0)));

		// On a narrow screen nothing makes the page itself scroll sideways.
		page.setViewportSize(390, 800);
		assertThat(rows).hasCount(6);
		// The results' charts take a moment to follow the new width; the wait fails if the page stays wider.
		page.waitForFunction("() => document.documentElement.scrollWidth <= 390");
		page.setViewportSize(1280, 800);

		// The last goal is selected; its suggestion goes into the form.
		JsonNode chosen = suggestions.get(2).get("parameters");
		panel.getByRole(AriaRole.BUTTON, new Locator.GetByRoleOptions().setName("Use these parameters")).click();

		assertThat(page).hasURL(Pattern.compile("/simulation$"));
		// T, s and the kept g are the run's.
		Map.of("Days", 1, "Hours", 2, "Minutes", 3, "Speed multiplier s", 400)
				.forEach((label, expected) -> assertThat(field(label)).hasValue(String.valueOf(expected)));
		Assertions.assertEquals(0, run.get("packageGenerationInterval").decimalValue()
				.compareTo(new BigDecimal(field(INTERVAL).inputValue())));
		for (String name : MACHINES) {
			BigDecimal shown = new BigDecimal(field(name).inputValue());
			Assertions.assertEquals(0, multiplier(suggestions.get(2), name).compareTo(shown), name + " " + shown);
		}
		assertThat(page.locator(".duration-minutes")).hasText("1563 min");
		// Copying started nothing.
		assertThat(page.getByText("No run is active.")).isVisible();
		Assertions.assertEquals(6, storedRuns());

		page.getByRole(AriaRole.BUTTON, new Page.GetByRoleOptions().setName("Start run")).click();

		assertThat(page.getByRole(AriaRole.REGION, new Page.GetByRoleOptions().setName("Progress of the run"))
				.getByRole(AriaRole.HEADING)).hasText("Run 7");
		Assertions.assertEquals(7, storedRuns());
		JsonNode started = json.readTree(page.request().get("/api/runs/7").text()).get("parameters");
		for (String key : new String[] { "simulationDays", "simulationHours", "simulationMinutes", "speedMultiplier",
				"packageGenerationInterval" }) {
			Assertions.assertEquals(0, chosen.get(key).decimalValue().compareTo(started.get(key).decimalValue()), key);
		}
		for (String name : MACHINES) {
			Assertions.assertEquals(0, multiplier(suggestions.get(2), name)
					.compareTo(started.get("machinePowerMultipliers").get(name).decimalValue()), name);
		}
		stopRun();
		Assertions.assertEquals(1, optimizations.size());
		Assertions.assertTrue(pageErrors.isEmpty(), () -> "page errors: " + pageErrors);
	}

	private static BigDecimal multiplier(JsonNode suggestion, String machine) {
		return suggestion.get("parameters").get("machinePowerMultipliers").get(machine).decimalValue();
	}

	private Locator field(String label) {
		return page.getByLabel(label, new Page.GetByLabelOptions().setExact(true));
	}

	private long storedRuns() throws IOException {
		return json.readTree(page.request().get("/api/runs?size=1").text()).get("total").longValue();
	}

	/** @param m the multipliers in the order of the machines */
	private static String body(int days, int hours, int minutes, int speed, String interval, String... m) {
		StringBuilder multipliers = new StringBuilder();
		for (int i = 0; i < m.length; i++) {
			multipliers.append(i > 0 ? "," : "").append('"').append(MACHINES.get(i)).append("\":").append(m[i]);
		}
		return ("{\"simulationDays\":%d,\"simulationHours\":%d,\"simulationMinutes\":%d,\"speedMultiplier\":%d,"
				+ "\"packageGenerationInterval\":%s,\"machinePowerMultipliers\":{%s}}")
				.formatted(days, hours, minutes, speed, interval, multipliers);
	}

	private void startRun(String body) {
		APIResponse started = page.request().post("/api/simulation/start",
				RequestOptions.create().setHeader("Content-Type", "application/json").setData(body));
		Assertions.assertEquals(201, started.status(), started.text());
	}

	private void stopRun() {
		Assertions.assertEquals(200, page.request().post("/api/simulation/stop").status());
	}
}
