package com.SE.Vibe.Coding_Base;

import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;

import java.util.regex.Pattern;

import com.microsoft.playwright.Locator;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.options.AriaRole;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;

class SmokeBrowserTest extends BrowserTest {

	@Test
	void startPageAndDeepLinkShowTheAppShell() {
		page.navigate("/");
		assertThat(navigationLink()).isVisible();
		assertThat(heading("Island 1 monitoring")).isVisible();

		page.navigate("/no/such/view");
		assertThat(navigationLink()).isVisible();
		assertThat(heading("Page not found")).isVisible();
		assertThat(page).hasURL(Pattern.compile(".*/no/such/view$"));

		// Navigation inside the app keeps the document: a value set on it survives.
		page.evaluate("() => window.sameDocument = true");
		navigationLink().click();
		assertThat(heading("Island 1 monitoring")).isVisible();
		Assertions.assertEquals(Boolean.TRUE, page.evaluate("() => window.sameDocument"));

		Assertions.assertTrue(pageErrors.isEmpty(), () -> "page errors: " + pageErrors);
	}

	private Locator navigationLink() {
		return page.getByRole(AriaRole.NAVIGATION)
				.getByRole(AriaRole.LINK, new Locator.GetByRoleOptions().setName("Monitoring"));
	}

	private Locator heading(String name) {
		return page.getByRole(AriaRole.HEADING, new Page.GetByRoleOptions().setName(name));
	}
}
