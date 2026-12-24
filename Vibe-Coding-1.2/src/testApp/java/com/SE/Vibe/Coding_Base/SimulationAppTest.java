package com.SE.Vibe.Coding_Base;

import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.ArrayList;
import java.util.List;
import java.util.regex.Pattern;

import com.microsoft.playwright.Browser;
import com.microsoft.playwright.Locator;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.Playwright;
import com.microsoft.playwright.assertions.LocatorAssertions;
import com.microsoft.playwright.options.AriaRole;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Timeout;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.SpringBootTest.WebEnvironment;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.boot.web.server.LocalServerPort;
import org.springframework.beans.factory.annotation.Autowired;

/** Starting, watching and stopping runs in a real browser, in two tabs at once. */
@Timeout(120)
@SpringBootTest(webEnvironment = WebEnvironment.RANDOM_PORT, properties = {
		"ftdt.mqtt.enabled=false",
		"ftdt.db.url=jdbc:h2:mem:testapp-simulation"
})
class SimulationAppTest {

	private static final String REFUSAL = "A run is already active. Stop it or wait for it to end.";

	@LocalServerPort
	private int port;

	@Autowired
	private TestRestTemplate http;

	private Playwright playwright;
	private Browser browser;
	private final List<String> browserErrors = new ArrayList<>();

	@BeforeEach
	void launchBrowser() {
		playwright = Playwright.create();
		browser = playwright.chromium().launch();
	}

	@AfterEach
	void closeBrowser() {
		// Whatever a failed test left running must not meet the next one.
		http.postForEntity("/api/simulation/stop", null, String.class);
		playwright.close();
		assertEquals(List.of(), browserErrors, "errors in the browser");
	}

	@Test
	void aRunStartedInOneTabIsShownEverywhereAndCanBeStopped() {
		Page first = open("/simulation");
		assertThat(first.locator(".total-minutes")).hasText("150 min");
		assertThat(first.locator(".real-duration")).hasText("1:15:00");
		assertThat(first.locator(".progress .state")).hasText("No run is active.");
		assertThat(button(first, "Stop run")).isDisabled();
		assertThat(indicator(first)).hasCount(0);
		Page second = open("/tracking");
		assertThat(indicator(second)).hasCount(0);

		button(first, "Start run").click();

		assertThat(first.locator(".progress .state")).hasText(Pattern.compile("Run \\d+ is active\\."));
		String id = first.locator(".progress .state").textContent().replaceAll("\\D", "");
		// At s = 2 the simulated time passes 4 s after 2 s.
		assertThat(first.locator(".figures .time")).hasText(Pattern.compile("0:00:0[4-9] of 2:30:00"));
		assertThat(first.locator(".figures .expected")).hasText("150");
		assertThat(first.locator(".figures .generated")).hasText(Pattern.compile("[1-9]\\d*"));
		assertThat(first.locator(".figures .completed")).hasText(Pattern.compile("\\d+"));
		assertThat(first.locator(".figures .overheating")).hasText(Pattern.compile("\\d+"));
		assertThat(first.locator(".figures .percentage")).hasText(Pattern.compile("0\\.\\d %"));
		// The other tab, on another route, has followed without being touched.
		Pattern active = Pattern.compile("Run " + id + " active · \\d+\\.\\d %");
		assertThat(indicator(second)).hasText(active);

		// On every route.
		for (String route : List.of("Monitoring", "Package tracking", "Stored runs", "Run comparison")) {
			first.getByRole(AriaRole.LINK, new Page.GetByRoleOptions().setName(route).setExact(true)).click();
			assertThat(first.locator("h1")).hasText(route);
			assertThat(indicator(first)).hasText(active);
		}

		// A second start, from the second page.
		indicator(second).click();
		assertThat(second).hasURL(url("/simulation"));
		assertThat(second.locator(".progress .state")).hasText("Run " + id + " is active.");
		assertThat(button(second, "Start run")).isEnabled();
		button(second, "Start run").click();
		assertThat(second.locator(".failure")).hasText(REFUSAL);
		assertThat(second.locator(".progress .state")).hasText("Run " + id + " is active.");

		// Stopped from the first tab.
		indicator(first).click();
		button(first, "Stop run").click();

		for (Page page : List.of(first, second)) {
			assertThat(page.locator(".progress .state")).hasText("No run is active.");
			assertThat(indicator(page)).hasCount(0);
			assertThat(button(page, "Stop run")).isDisabled();
		}
		assertThat(second.locator(".failure")).hasCount(0);
	}

	@Test
	void aRunEndsByItselfAndTheEnteredValuesAreStillThere() {
		Page page = open("/simulation");
		// One simulated hour at s = 500 takes 7.2 s.
		input(page, "Hours").fill("1");
		input(page, "Minutes").fill("0");
		input(page, "Speed multiplier s").fill("500");
		assertThat(page.locator(".total-minutes")).hasText("60 min");
		assertThat(page.locator(".real-duration")).hasText("0:00:07");
		input(page, "HighBay01").fill("2.1");
		assertThat(page.locator("mat-error")).hasText("Enter a number from 0.5 to 2.0 with at most one decimal.");
		assertThat(button(page, "Start run")).isDisabled();
		input(page, "HighBay01").fill("1.5");

		button(page, "Start run").click();
		assertThat(page.locator(".figures .time")).hasText(Pattern.compile("0:\\d\\d:\\d\\d of 1:00:00"));
		page.getByRole(AriaRole.LINK, new Page.GetByRoleOptions().setName("Package tracking")).click();
		assertThat(indicator(page)).hasCount(1);
		// Nothing is done from here on.
		assertThat(indicator(page)).hasCount(0, new LocatorAssertions.HasCountOptions().setTimeout(20_000));
		page.getByRole(AriaRole.LINK, new Page.GetByRoleOptions().setName("Simulation").setExact(true)).click();

		assertThat(page.locator(".progress .state")).hasText("No run is active.");
		assertThat(input(page, "Speed multiplier s")).hasValue("500");
		assertThat(input(page, "HighBay01")).hasValue("1.5");
		assertThat(page.locator(".total-minutes")).hasText("60 min");
	}

	@Test
	void theTopBarKeepsItsHeightWhenARunStartsAndEnds() {
		// A year at s = 1 does not end by itself, and shows the longest run indicator.
		Page page = open("/simulation");
		// 1009 px is what a window 1024 px wide leaves beside a scroll bar.
		for (int width : new int[] { 1009, 1024, 1280, 1920 }) {
			page.setViewportSize(width, 768);
			Locator bar = page.locator("mat-toolbar");
			assertThat(indicator(page)).hasCount(0);
			double without = bar.boundingBox().height;

			button(page, "Start run").click();
			assertThat(indicator(page)).containsText("active");
			double with = bar.boundingBox().height;
			// The widest the indicator gets: a run ID of four digits at 100 %.
			indicator(page).evaluate("link => link.querySelector('span.mdc-button__label').textContent ="
					+ " 'Run 8888 active · 88.8 %'");
			double widest = bar.boundingBox().height;

			assertEquals(without, with, 0.5, "at " + width + " px");
			assertEquals(without, widest, 0.5, "with a long run ID at " + width + " px");
			button(page, "Stop run").click();
			assertThat(indicator(page)).hasCount(0);
		}
	}

	/** A new tab. A refused request is reported by the browser itself, and is expected. */
	private Page open(String path) {
		Page page = browser.newPage();
		page.onPageError(browserErrors::add);
		page.onConsoleMessage(message -> {
			if ("error".equals(message.type()) && !message.text().contains("status of 409")) {
				browserErrors.add(message.text());
			}
		});
		page.navigate(url(path));
		return page;
	}

	private static Locator indicator(Page page) {
		return page.locator("mat-toolbar a.run-indicator");
	}

	private static Locator button(Page page, String name) {
		return page.getByRole(AriaRole.BUTTON, new Page.GetByRoleOptions().setName(name));
	}

	private static Locator input(Page page, String label) {
		return page.getByLabel(label, new Page.GetByLabelOptions().setExact(true));
	}

	private String url(String path) {
		return "http://localhost:" + port + path;
	}
}
