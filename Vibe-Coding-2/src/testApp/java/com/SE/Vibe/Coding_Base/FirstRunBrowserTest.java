package com.SE.Vibe.Coding_Base;

import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;

import java.util.regex.Pattern;

import com.microsoft.playwright.Locator;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.options.AriaRole;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;

/**
 * USE-1: the way of a first-time analyst from the start page to the results of a
 * run with the default settings (PLAN.md I-20). Everything pressed or looked for
 * is found by what is visible on the page: its role and its label, or its text.
 */
class FirstRunBrowserTest extends BrowserTest {

	@Test
	void leadsFromTheStartPageToTheResultsOfADefaultRunByItsLabelsAlone() {
		page.navigate("/");

		link("Simulation").click();

		assertThat(page.getByText("With the default settings a run takes 75 minutes.")).isVisible();
		assertThat(page.getByText("You can stop it at any time with Stop run; its results are kept."))
				.isVisible();
		assertThat(button("Stop run")).isDisabled();
		// Nothing is entered: the form holds the defaults.
		button("Start run").click();

		assertThat(heading("Run 1")).isVisible();
		assertThat(button("Stop run")).isEnabled();
		button("Stop run").click();

		assertThat(page.getByText("Run 1 has ended.")).isVisible();
		link("Open results").click();

		assertThat(heading("Run 1")).isVisible();
		assertThat(heading("Results")).isVisible();
		assertThat(page.getByText("Generated packages", new Page.GetByTextOptions().setExact(true))).isVisible();
		assertThat(page).hasURL(Pattern.compile("/runs/1$"));
		// That it was a run with the defaults: 2 h 30 min at s = 2.
		assertThat(page.getByText("0 d 2 h 30 min (T = 150 min)")).isVisible();
		Assertions.assertTrue(pageErrors.isEmpty(), () -> "page errors: " + pageErrors);
	}

	private Locator link(String name) {
		return page.getByRole(AriaRole.LINK, new Page.GetByRoleOptions().setName(name).setExact(true));
	}

	private Locator button(String name) {
		return page.getByRole(AriaRole.BUTTON, new Page.GetByRoleOptions().setName(name).setExact(true));
	}

	private Locator heading(String name) {
		return page.getByRole(AriaRole.HEADING, new Page.GetByRoleOptions().setName(name).setExact(true));
	}
}
