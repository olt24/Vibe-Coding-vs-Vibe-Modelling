package com.SE.Vibe.Coding_Base;

import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.time.Duration;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.regex.Pattern;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.microsoft.playwright.Browser;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.Playwright;
import com.microsoft.playwright.Response;
import com.microsoft.playwright.options.AriaRole;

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

/** AC-9 in a real browser: suggestions with g kept, the three goals, and a run started from one of them. */
@Timeout(120)
@SpringBootTest(webEnvironment = WebEnvironment.RANDOM_PORT, properties = {
		"ftdt.mqtt.enabled=false",
		"ftdt.db.url=jdbc:h2:mem:testapp-optimization"
})
class OptimizationAppTest {

	private static final List<String> MACHINES = List.of("SortingLine01", "VacuumGripper02", "ConveyorBelt01",
			"VacuumGripper01", "MultiProcessing01", "HighBay01");

	/**
	 * The run the suggestions are asked for. Its duration is given as minutes alone, which the API takes
	 * and the form does not; its g is not the default. At s = 500 it takes 10.8 s.
	 */
	private static final String BASIS = "{\"simulationDays\":0,\"simulationHours\":0,\"simulationMinutes\":90,"
			+ "\"speedMultiplier\":500,\"packageGenerationInterval\":1.7,\"machinePowerMultipliers\":"
			+ "{\"SortingLine01\":1.1,\"VacuumGripper02\":1.2,\"ConveyorBelt01\":1.3,\"VacuumGripper01\":1.4,"
			+ "\"MultiProcessing01\":1.5,\"HighBay01\":1.6}}";

	@LocalServerPort
	private int port;

	@Autowired
	private TestRestTemplate http;

	private final ObjectMapper json = new ObjectMapper();
	private final List<String> browserErrors = new ArrayList<>();
	private final List<String> posted = new ArrayList<>();
	private Playwright playwright;
	private Page page;

	@BeforeEach
	void openBrowser() {
		playwright = Playwright.create();
		Browser browser = playwright.chromium().launch();
		page = browser.newPage();
		page.onPageError(browserErrors::add);
		page.onConsoleMessage(message -> {
			if ("error".equals(message.type())) {
				browserErrors.add(message.text());
			}
		});
		page.onRequest(request -> {
			if ("POST".equals(request.method())) {
				posted.add(request.url().replaceFirst("^https?://[^/]+", ""));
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
	void aSuggestionWithGKeptIsComparedForEveryGoalCopiedIntoTheFormAndStartsARun() throws Exception {
		long id = start(BASIS);
		waitUntilNoRunIsActive();
		page.navigate(url("/runs/" + id));
		assertThat(page.locator("app-run-results")).hasCount(1);
		assertThat(page.locator(".keep mat-checkbox")).hasCount(7);
		assertThat(page.locator(".keep input:checked")).hasCount(0);

		page.getByRole(AriaRole.CHECKBOX, new Page.GetByRoleOptions().setName("g").setExact(true)).check();
		Response response = page.waitForResponse(answer -> answer.url().endsWith("/optimize"),
				() -> page.getByRole(AriaRole.BUTTON, new Page.GetByRoleOptions().setName("Suggest parameters"))
						.click());

		assertEquals(200, response.status());
		assertEquals(json.readTree("{\"fixG\":true,\"fixedMachines\":[]}"),
				json.readTree(response.request().postData()));
		JsonNode suggestions = json.readTree(response.text()).get("suggestions");
		assertEquals(3, suggestions.size());
		for (JsonNode suggestion : suggestions) {
			JsonNode parameters = suggestion.get("parameters");
			// AC-9: T, s and g of the run.
			assertEquals(List.of(0, 0, 90, 500), List.of(parameters.get("simulationDays").asInt(),
					parameters.get("simulationHours").asInt(), parameters.get("simulationMinutes").asInt(),
					parameters.get("speedMultiplier").asInt()));
			assertEquals(1.7, parameters.get("packageGenerationInterval").asDouble());
			for (String machine : MACHINES) {
				double m = parameters.get("machinePowerMultipliers").get(machine).asDouble();
				assertTrue(m >= 0.5 && m <= 2.0 && Math.abs(m * 10 - Math.round(m * 10)) < 1e-9, machine + " " + m);
			}
		}

		Map<String, String> goals = Map.of("Most packages per hour", "MAX_PACKAGES_PER_HOUR",
				"Least energy per hour", "MIN_ENERGY_PER_HOUR",
				"Least energy per package", "MIN_ENERGY_PER_PACKAGE");
		for (String label : List.of("Least energy per hour", "Least energy per package", "Most packages per hour",
				"Least energy per package")) {
			page.getByRole(AriaRole.RADIO, new Page.GetByRoleOptions().setName(label)).check();

			JsonNode multipliers = suggestions.get(goals.get(label)).get("parameters").get("machinePowerMultipliers");
			assertThat(page.locator(".suggested-values tbody th"))
					.hasText(MACHINES.stream().map(machine -> "m of " + machine).toArray(String[]::new));
			assertThat(page.locator(".suggested-values td.current"))
					.hasText(new String[] { "1.1", "1.2", "1.3", "1.4", "1.5", "1.6" });
			assertThat(page.locator(".suggested-values td.suggested")).hasText(MACHINES.stream()
					.map(machine -> oneDecimal(multipliers.get(machine).asDouble())).toArray(String[]::new));
		}
		assertEquals(List.of("/api/runs/" + id + "/optimize"), posted, "switching goals asked for nothing");

		// Also on a phone nothing scrolls sideways.
		page.setViewportSize(360, 700);
		page.waitForTimeout(500);
		assertEquals(0, page.evaluate("() => document.documentElement.scrollWidth"
				+ " - document.documentElement.clientWidth"), "the page scrolls sideways at 360 px");
		assertEquals(0, page.evaluate("() => { const box = document.querySelector('.suggested-values').parentElement;"
				+ " return box.scrollWidth - box.clientWidth }"), "the comparison is cut off at 360 px");

		JsonNode chosen = suggestions.get("MIN_ENERGY_PER_PACKAGE").get("parameters");
		page.getByRole(AriaRole.BUTTON, new Page.GetByRoleOptions().setName("Use these parameters")).click();

		assertThat(page).hasURL(Pattern.compile("/simulation$"));
		// The view opens at its top, not at the height the button had on the page before.
		assertThat(page.locator(".run-panel")).isVisible();
		page.waitForTimeout(500);
		assertEquals(0, ((Number) page.evaluate("() => window.scrollY")).intValue(), "scrolled down on /simulation");
		page.setViewportSize(1280, 720);
		// The same T, 90 min, within the limits of the form.
		assertField("Days", "0");
		assertField("Hours", "1");
		assertField("Minutes", "30");
		assertField("Speed multiplier s", "500");
		assertField("Package interval g (min)", "1.7");
		for (String machine : MACHINES) {
			assertEquals(chosen.get("machinePowerMultipliers").get(machine).asDouble(),
					Double.parseDouble(field(machine).inputValue()), machine);
		}
		// Nothing has been started by that.
		page.waitForTimeout(500);
		assertEquals(1, posted.size());
		assertTrue(!status().get("running").asBoolean(), status().toString());

		page.getByRole(AriaRole.BUTTON, new Page.GetByRoleOptions().setName("Start run").setExact(true)).click();

		assertThat(page.locator(".progress .state")).hasText(Pattern.compile("Run \\d+ is active\\."));
		JsonNode running = status().get("parameters");
		assertEquals(1, running.get("simulationHours").asInt());
		assertEquals(30, running.get("simulationMinutes").asInt());
		assertEquals(500, running.get("speedMultiplier").asInt());
		assertEquals(chosen.get("packageGenerationInterval").asDouble(),
				running.get("packageGenerationInterval").asDouble());
		for (String machine : MACHINES) {
			assertEquals(chosen.get("machinePowerMultipliers").get(machine).asDouble(),
					running.get("machinePowerMultipliers").get(machine).asDouble(), machine);
		}
	}

	private static String oneDecimal(double value) {
		return String.format(java.util.Locale.ROOT, "%.1f", value);
	}

	private com.microsoft.playwright.Locator field(String label) {
		return page.getByLabel(label, new Page.GetByLabelOptions().setExact(true));
	}

	private void assertField(String label, String value) {
		assertThat(field(label)).hasValue(value);
	}

	private JsonNode status() throws Exception {
		return json.readTree(http.getForObject("/api/simulation", String.class));
	}

	private void waitUntilNoRunIsActive() throws Exception {
		long deadline = System.nanoTime() + Duration.ofSeconds(60).toNanos();
		while (status().get("running").asBoolean()) {
			assertTrue(System.nanoTime() < deadline, "the run does not end");
			Thread.sleep(200);
		}
	}

	private long start(String parameters) throws Exception {
		HttpHeaders headers = new HttpHeaders();
		headers.setContentType(MediaType.APPLICATION_JSON);
		ResponseEntity<String> answer = http.postForEntity("/api/simulation/start",
				new HttpEntity<>(parameters, headers), String.class);
		assertEquals(HttpStatus.CREATED, answer.getStatusCode(), answer.getBody());
		return json.readTree(answer.getBody()).get("runId").asLong();
	}

	private String url(String path) {
		return "http://localhost:" + port + path;
	}
}
