package com.SE.Vibe.Coding_Base;

import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;

import java.util.regex.Pattern;

import com.microsoft.playwright.Locator;
import com.microsoft.playwright.Page;

import org.junit.jupiter.api.Test;
import org.springframework.test.annotation.DirtiesContext;

/**
 * The way of SRS USE-1 (PLAN.md I-20): from the start page to the results of a run started with the
 * prefilled defaults and stopped. Every control is found by the text a user sees, and by nothing a user
 * does not see: no style class, element name or hidden label.
 */
// The test stores a run.
@DirtiesContext
class FirstTimeUseBrowserTest extends BrowserTest {

	@Test
	void fromTheStartPageADefaultRunIsStartedStoppedAndItsResultsOpened() {
		page.navigate(origin() + "/");

		// The way to the simulation view.
		text("Simulation").click();

		// What the analyst reads there before doing anything.
		assertThat(text(Pattern.compile("With the default parameters a run takes 75 minutes\\. "
				+ "You can stop a run at any time, and its results are kept\\."))).isVisible();
		assertThat(text("Real duration T ÷ s: 1:15:00")).isVisible();

		// Nothing is entered: the form is as it came.
		text("Start run").click();

		// The run is under way, and the way to stop it is there to see.
		assertThat(text(Pattern.compile("^\\s*Run \\d+ started\\.\\s*$"))).isVisible();
		assertThat(text("Stop run")).isVisible();
		assertThat(text("Stop run")).isInViewport();

		text("Stop run").click();

		// The offer at the end leads to the results.
		assertThat(text(Pattern.compile("^\\s*Run 1 stopped\\.\\s*$"))).isVisible();
		assertThat(text("Open results")).isInViewport();
		text("Open results").click();

		assertThat(page).hasURL(origin() + "/runs/1");
		assertThat(text("Results")).isVisible();
		assertThat(text("Generated packages")).isVisible();
		assertThat(text("Total energy")).isVisible();
		assertNothingWentWrong();
	}

	/** What shows exactly this text. */
	private Locator text(String exact) {
		return page.getByText(exact, new Page.GetByTextOptions().setExact(true));
	}

	private Locator text(Pattern pattern) {
		return page.getByText(pattern);
	}
}
