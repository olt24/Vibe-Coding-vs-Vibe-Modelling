package com.SE.Vibe.Coding_Base;

import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.ArrayList;
import java.util.List;

import com.microsoft.playwright.Browser;
import com.microsoft.playwright.Locator;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.Playwright;
import com.microsoft.playwright.Response;
import com.microsoft.playwright.options.AriaRole;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.SpringBootTest.WebEnvironment;
import org.springframework.boot.web.server.LocalServerPort;

@SpringBootTest(webEnvironment = WebEnvironment.RANDOM_PORT, properties = {
		"ftdt.mqtt.enabled=false",
		"ftdt.db.url=jdbc:h2:mem:testapp"
})
class SmokeAppTest {

	private static Playwright playwright;
	private static Browser browser;

	@LocalServerPort
	private int port;

	private Page page;
	private final List<String> pageErrors = new ArrayList<>();

	@BeforeAll
	static void launchBrowser() {
		playwright = Playwright.create();
		browser = playwright.chromium().launch();
	}

	@AfterAll
	static void closeBrowser() {
		if (playwright != null) {
			playwright.close();
		}
	}

	@BeforeEach
	void openPage() {
		page = browser.newPage();
		pageErrors.clear();
		page.onPageError(pageErrors::add);
		page.onConsoleMessage(message -> {
			if ("error".equals(message.type())) {
				pageErrors.add(message.text());
			}
		});
	}

	@AfterEach
	void closePage() {
		page.close();
		assertEquals(List.of(), pageErrors, "errors in the browser");
	}

	@Test
	void startPageShowsTheShellAndNavigatesWithoutReloading() {
		Response response = page.navigate(url("/"));

		assertEquals(200, response.status());
		assertThat(page.locator(".brand")).hasText("FT-DT");
		assertThat(heading()).hasText("Monitoring");

		// A full page load would discard this marker.
		page.evaluate("window.ftdtMarker = true");
		page.getByRole(AriaRole.LINK, new Page.GetByRoleOptions().setName("Simulation")).click();

		assertThat(page).hasURL(url("/simulation"));
		assertThat(heading()).hasText("Simulation");
		assertEquals(true, page.evaluate("window.ftdtMarker"));
	}

	@Test
	void deepLinkWorksOnDirectLoadAndReload() {
		assertEquals(200, page.navigate(url("/runs/compare")).status());
		assertThat(heading()).hasText("Run comparison");

		assertEquals(200, page.reload().status());
		assertThat(heading()).hasText("Run comparison");
	}

	private Locator heading() {
		return page.getByRole(AriaRole.HEADING, new Page.GetByRoleOptions().setLevel(1));
	}

	private String url(String path) {
		return "http://localhost:" + port + path;
	}
}
