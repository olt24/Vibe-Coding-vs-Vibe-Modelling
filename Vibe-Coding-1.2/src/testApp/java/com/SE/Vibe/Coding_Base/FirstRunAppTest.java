package com.SE.Vibe.Coding_Base;

import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.ArrayList;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import com.microsoft.playwright.Browser;
import com.microsoft.playwright.Locator;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.Playwright;
import com.microsoft.playwright.options.AriaRole;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Timeout;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.SpringBootTest.WebEnvironment;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.boot.web.server.LocalServerPort;

/**
 * The path of a first-time analyst (USE-1, PLAN.md I-20), from the start page to a run's results, finding
 * everything by what is written on the page and by what a link or button is: no ids, classes or test hooks.
 * Whether a person who has never seen FT-DT finds this path, only such a person can show.
 */
@Timeout(120)
@SpringBootTest(webEnvironment = WebEnvironment.RANDOM_PORT, properties = {
		"ftdt.mqtt.enabled=false",
		"ftdt.db.url=jdbc:h2:mem:testapp-first-run"
})
class FirstRunAppTest {

	@LocalServerPort
	private int port;

	@Autowired
	private TestRestTemplate http;

	private final List<String> browserErrors = new ArrayList<>();
	private Playwright playwright;

	@AfterEach
	void close() {
		http.postForEntity("/api/simulation/stop", null, String.class);
		playwright.close();
		assertEquals(List.of(), browserErrors, "errors in the browser");
	}

	@Test
	void fromTheStartPageToTheResultsOfAStoppedDefaultRunByVisibleWordsAlone() {
		playwright = Playwright.create();
		Browser browser = playwright.chromium().launch();
		Page page = browser.newPage();
		page.onPageError(browserErrors::add);
		page.onConsoleMessage(message -> {
			if ("error".equals(message.type())) {
				browserErrors.add(message.text());
			}
		});
		page.navigate("http://localhost:" + port);

		// Find the simulation view from the start page.
		link(page, "Simulation").click();
		assertThat(page.getByRole(AriaRole.HEADING, new Page.GetByRoleOptions().setName("Simulation").setExact(true)))
				.isVisible();

		// Start a run with what is filled in already, and see what to expect and how to stop it.
		assertThat(page.getByText("With the default parameters, a run takes 75 minutes.")).isVisible();
		assertThat(page.getByText("You can stop a run at any time; its results up to then are kept.")).isVisible();
		assertThat(page.getByLabel("Speed multiplier s", new Page.GetByLabelOptions().setExact(true))).hasValue("2");
		assertThat(page.getByText("1:15:00")).isVisible();
		button(page, "Start run").click();
		assertThat(page.getByText(Pattern.compile("^Run \\d+ is active\\.$"))).isVisible();
		Matcher active = Pattern.compile("Run (\\d+) is active")
				.matcher(page.getByText(Pattern.compile("^Run \\d+ is active\\.$")).textContent());
		active.find();
		String run = active.group(1);

		// Let it run for a while, then stop it.
		assertThat(page.getByText(Pattern.compile("0:00:0[4-9] of 2:30:00"))).isVisible();
		button(page, "Stop run").click();

		// The offer at the end of the run opens its results.
		assertThat(page.getByText("Run " + run + " has ended.")).isVisible();
		page.getByText("Open results").click();

		assertThat(page.getByRole(AriaRole.HEADING, new Page.GetByRoleOptions().setName("Run " + run).setExact(true)))
				.isVisible();
		assertThat(page.getByRole(AriaRole.HEADING, new Page.GetByRoleOptions().setName("Results").setExact(true)))
				.isVisible();
		assertThat(page.getByText("Total energy").first()).isVisible();
		assertThat(page.getByText("Most overheating events").or(page.getByText("No machine overheated.")).first())
				.isVisible();
	}

	private static Locator link(Page page, String name) {
		return page.getByRole(AriaRole.LINK, new Page.GetByRoleOptions().setName(name).setExact(true));
	}

	private static Locator button(Page page, String name) {
		return page.getByRole(AriaRole.BUTTON, new Page.GetByRoleOptions().setName(name).setExact(true));
	}
}
