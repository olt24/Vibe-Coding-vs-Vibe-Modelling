package com.SE.Vibe.Coding_Base;

import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.regex.Pattern;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.JsonNodeFactory;
import com.microsoft.playwright.APIResponse;
import com.microsoft.playwright.Locator;
import com.microsoft.playwright.Response;
import com.microsoft.playwright.options.RequestOptions;

import org.junit.jupiter.api.Test;
import org.springframework.test.annotation.DirtiesContext;

/** SRS AC-9 in a real browser: from a run's view to a run started with a suggestion (OPT-1 to OPT-5). */
// The test stores runs.
@DirtiesContext
class RunOptimizationBrowserTest extends BrowserTest {

	private static final ObjectMapper JSON = new ObjectMapper()
			.enable(DeserializationFeature.USE_BIG_DECIMAL_FOR_FLOATS)
			.setNodeFactory(JsonNodeFactory.withExactBigDecimals(true));

	private static final Map<String, String> GOALS = Map.of("MAX_PACKAGES_PER_HOUR", "Most packages per hour",
			"MIN_ENERGY_PER_HOUR", "Least energy per hour", "MIN_ENERGY_PER_PACKAGE", "Least energy per package");

	/** The requests the page sends that change something or compute suggestions. */
	private final List<String> posts = new ArrayList<>();

	@Test
	void suggestionsWithGFixedAreShownForEveryGoalAndOneIsStartedAsARun() throws Exception {
		// More than five runs, so that candidates can have different nearest runs.
		String asked = run("3.0", "1.2");
		for (String[] other : new String[][] { { "1.0", "0.5" }, { "1.5", "0.7" }, { "2.0", "1.0" }, { "2.5", "1.5" },
				{ "4.0", "1.8" }, { "5.0", "2.0" } }) {
			run(other[0], other[1]);
		}
		JsonNode runParameters = read("/api/runs/" + asked).get("parameters");
		page.onRequest(request -> {
			if (request.method().equals("POST")) {
				posts.add(request.url().substring(origin().length()));
			}
		});

		page.navigate(origin() + "/runs/" + asked);
		Locator panel = page.locator("app-run-optimization");
		assertThat(panel.locator("mat-checkbox")).hasCount(7);
		assertThat(panel.locator("mat-checkbox input:checked")).hasCount(0);
		assertThat(panel.locator(".suggestion")).hasCount(0);

		panel.locator("mat-checkbox[data-keep=g] label").click();
		assertThat(panel.locator("mat-checkbox[data-keep=g] input")).isChecked();
		String path = "/api/runs/" + asked + "/optimize";
		Response response = page.waitForResponse(answer -> answer.url().equals(origin() + path),
				() -> panel.locator("button.request").click());
		assertEquals(200, response.status(), response.text());
		JsonNode suggestions = JSON.readTree(response.text()).get("suggestions");
		assertEquals(3, suggestions.size());

		// Each goal shows its own suggestion: the six machines, and not the g that was kept.
		for (JsonNode suggestion : suggestions) {
			String goal = suggestion.get("goal").asText();
			assertThat(panel.locator("mat-radio-button[data-goal=" + goal + "]")).hasText(GOALS.get(goal));
			panel.locator("mat-radio-button[data-goal=" + goal + "] label").click();
			assertThat(panel.locator(".suggestion")).hasAttribute("data-shown", goal);
			assertThat(panel.locator(".suggestion tbody tr")).hasCount(6);
			assertThat(panel.locator("tr[data-parameter=g]")).hasCount(0);
			for (Machine machine : Machine.values()) {
				Locator row = panel.locator("tr[data-parameter=" + machine.machineName() + "]");
				assertThat(row.locator("td.current")).hasText("1.2");
				assertThat(row.locator("td.suggested")).hasText(suggestion.get("parameters")
						.get("machinePowerMultipliers").get(machine.machineName()).decimalValue().toPlainString());
			}
			JsonNode predictions = suggestion.get("predictions");
			for (String[] figure : new String[][] { { "packages-per-hour", "packagesPerHour" },
					{ "energy-per-hour", "energyPerHourWh" }, { "energy-per-package", "energyPerPackageWh" } }) {
				assertThat(panel.locator("[data-prediction=" + figure[0] + "]"))
						.hasText(String.format(Locale.ROOT, "%.2f", predictions.get(figure[1]).asDouble()));
			}
		}
		assertEquals(List.of(path), posts, "switching goals sends nothing");

		// AC-9: each suggestion keeps T, s and the fixed g, every multiplier in range with one decimal.
		for (JsonNode suggestion : suggestions) {
			JsonNode parameters = suggestion.get("parameters");
			for (String kept : new String[] { "simulationDays", "simulationHours", "simulationMinutes",
					"speedMultiplier", "packageGenerationInterval" }) {
				assertEquals(runParameters.get(kept), parameters.get(kept), kept);
			}
			for (JsonNode multiplier : parameters.get("machinePowerMultipliers")) {
				assertEquals(1, multiplier.decimalValue().scale(), multiplier.toString());
				assertTrue(multiplier.asDouble() >= 0.5 && multiplier.asDouble() <= 2.0, multiplier.toString());
			}
		}

		// In a narrow window the panel fits and nothing scrolls sideways.
		page.setViewportSize(390, 780);
		// The charts below the panel take their new width a moment after the window does.
		page.waitForFunction(
				"() => document.documentElement.scrollWidth === document.documentElement.clientWidth");
		assertEquals(true, page.evaluate("() => [...document.querySelectorAll('app-run-optimization mat-checkbox,"
				+ " app-run-optimization mat-radio-button, app-run-optimization table, app-run-optimization button')]"
				+ ".every(e => e.getBoundingClientRect().right <= window.innerWidth"
				+ " && e.getBoundingClientRect().left >= 0)"));
		page.setViewportSize(1280, 720);

		// The suggestion that is shown last is used.
		JsonNode used = suggestions.get(2);
		String latest = read("/api/simulation").get("runId").asText();
		panel.locator("button.use").click();
		assertThat(page).hasURL(origin() + "/simulation");

		JsonNode parameters = used.get("parameters");
		assertThat(field("days")).hasValue(shown(parameters.get("simulationDays")));
		assertThat(field("hours")).hasValue(shown(parameters.get("simulationHours")));
		assertThat(field("minutes")).hasValue("10");
		assertThat(field("speed")).hasValue("500");
		assertThat(field("interval")).hasValue("3");
		for (Machine machine : Machine.values()) {
			assertThat(field(machine.machineName()))
					.hasValue(shown(parameters.get("machinePowerMultipliers").get(machine.machineName())));
		}
		assertThat(page.locator("app-simulation button.start")).isEnabled();
		// Nothing was started by using it.
		assertEquals(List.of(path), posts);
		assertEquals(latest, read("/api/simulation").get("runId").asText());

		page.locator("app-simulation button.start").click();
		assertThat(page.locator("app-simulation .outcome")).hasText(Pattern.compile("^\\s*Run \\d+ started\\.\\s*$"));
		String started = page.locator("app-simulation .outcome").innerText().replaceAll("\\D", "");
		assertEquals(parameters, read("/api/runs/" + started).get("parameters"));
		assertEquals(List.of(path, "/api/simulation/start"), posts);
		waitForTheEnd(started);

		assertNothingWentWrong();
	}

	private Locator field(String name) {
		return page.locator("app-simulation input[name=" + name + "]");
	}

	/** A number as a number field shows it: 1.0 as 1, 10 as 10. */
	private static String shown(JsonNode number) {
		return number.decimalValue().stripTrailingZeros().toPlainString();
	}

	private JsonNode read(String path) throws IOException {
		APIResponse response = page.request().get(origin() + path);
		assertEquals(200, response.status(), response.text());
		return JSON.readTree(response.text());
	}

	/** A whole run of ten minutes at speed 500 with every multiplier the same; returns its ID. */
	private String run(String interval, String multiplier) throws InterruptedException {
		StringBuilder multipliers = new StringBuilder();
		for (Machine machine : Machine.values()) {
			multipliers.append(multipliers.length() == 0 ? "" : ",").append('"').append(machine.machineName())
					.append("\":").append(multiplier);
		}
		String body = "{\"simulationDays\":0,\"simulationHours\":0,\"simulationMinutes\":10,\"speedMultiplier\":500,"
				+ "\"packageGenerationInterval\":" + interval + ",\"machinePowerMultipliers\":{" + multipliers + "}}";
		APIResponse response = page.request().post(origin() + "/api/simulation/start",
				RequestOptions.create().setHeader("Content-Type", "application/json").setData(body));
		assertEquals(201, response.status(), response.text());
		String id = response.text().replaceAll("\\D", "");
		waitForTheEnd(id);
		return id;
	}

	private void waitForTheEnd(String id) throws InterruptedException {
		long deadline = System.nanoTime() + 20_000_000_000L;
		while (page.request().get(origin() + "/api/simulation").text().contains("\"running\":true")) {
			if (System.nanoTime() > deadline) {
				throw new AssertionError("run " + id + " did not end");
			}
			Thread.sleep(100);
		}
	}
}
