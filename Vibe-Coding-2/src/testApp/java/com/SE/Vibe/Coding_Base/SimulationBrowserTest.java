package com.SE.Vibe.Coding_Base;

import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;

import java.util.regex.Pattern;

import com.microsoft.playwright.Locator;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.options.AriaRole;
import com.microsoft.playwright.options.BoundingBox;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;

class SimulationBrowserTest extends BrowserTest {

	/** What the browser itself logs about the start that this test has refused. */
	private static final String REFUSED_START =
			"Failed to load resource: the server responded with a status of 409 ()";

	@Test
	void startsFollowsAndStopsARunThatEveryOpenPageShows() {
		page.navigate("/simulation");
		assertThat(page.locator(".duration-minutes")).hasText("150 min");
		assertThat(page.locator(".real-duration")).hasText("1:15:00");
		assertThat(page.getByText("No run is active.")).isVisible();
		assertThat(button(page, "Stop run")).isDisabled();
		// Opened before the run: it has to learn of it without a reload.
		Page other = page.context().newPage();
		other.onPageError(pageErrors::add);
		other.onConsoleMessage(message -> {
			if ("error".equals(message.type()) && !message.text().equals(REFUSED_START)) {
				pageErrors.add(message.text());
			}
		});
		other.navigate("/");
		assertThat(other.locator("app-machine-card")).hasCount(6);
		assertThat(indicator(other)).hasCount(0);

		// Invalid input is shown and blocks starting.
		Locator speed = page.getByLabel("Speed multiplier s");
		speed.fill("501");
		assertThat(page.getByText("A whole number from 1 to 500")).isVisible();
		assertThat(button(page, "Start run")).isDisabled();
		assertThat(page.locator(".real-duration")).hasText("—");
		// 150 minutes in 150 seconds: it lasts, and it moves visibly.
		speed.fill("60");
		assertThat(page.locator(".real-duration")).hasText("0:02:30");
		button(page, "Start run").click();

		Locator progress = page.getByRole(AriaRole.REGION,
				new Page.GetByRoleOptions().setName("Progress of the run"));
		assertThat(progress.getByRole(AriaRole.HEADING)).hasText("Run 1");
		assertThat(progress.locator(".time")).hasText(Pattern.compile("^\\d:\\d\\d:\\d\\d of 2:30:00$"));
		assertThat(progress.locator(".expected")).hasText("150");
		assertThat(progress.locator(".generated")).hasText(Pattern.compile("^([2-9]|\\d\\d+)$"));
		assertThat(progress.locator(".percent")).not().hasText("0.0 %");
		assertThat(progress.locator(".completed")).hasText(Pattern.compile("^\\d+$"));
		assertThat(progress.locator(".overheating")).hasText(Pattern.compile("^\\d+$"));
		String time = progress.locator(".time").textContent();
		assertThat(progress.locator(".time")).not().hasText(time);
		assertThat(indicator(page)).containsText("Run 1 active");
		assertThat(indicator(other)).containsText("Run 1 active");

		// A message of two lines pushes down what follows instead of being hidden by it.
		Locator upper = page.getByLabel("SortingLine01");
		upper.fill("2.1");
		BoundingBox message = page.locator("mat-error").boundingBox();
		BoundingBox below = field(page, "VacuumGripper01").boundingBox();
		Assertions.assertTrue(message.height > 20, () -> "the message takes two lines: " + message.height);
		Assertions.assertTrue(message.y + message.height <= below.y,
				() -> "the message ends at " + (message.y + message.height) + ", the next field starts at " + below.y);
		upper.fill("1");

		// Another route of the same page: the indicator stays, and so do the values.
		page.getByRole(AriaRole.LINK, new Page.GetByRoleOptions().setName("Monitoring")).click();
		assertThat(page.locator("app-machine-card")).hasCount(6);
		assertThat(indicator(page)).containsText(Pattern.compile("Run 1 active · \\d+ %"));
		indicator(page).click();
		assertThat(page.getByLabel("Speed multiplier s")).hasValue("60");
		assertThat(progress.getByRole(AriaRole.HEADING)).hasText("Run 1");

		// A second start, from the other page.
		indicator(other).click();
		assertThat(other.locator(".real-duration")).hasText("1:15:00");
		button(other, "Start run").click();
		assertThat(other.getByRole(AriaRole.ALERT)).hasText("A run is already active");
		assertThat(other.getByRole(AriaRole.HEADING, new Page.GetByRoleOptions().setName("Run 1"))).isVisible();

		button(page, "Stop run").click();

		for (Page each : new Page[] { page, other }) {
			assertThat(each.getByText("No run is active.")).isVisible();
			assertThat(indicator(each)).hasCount(0);
			assertThat(button(each, "Stop run")).isDisabled();
			assertThat(button(each, "Start run")).isEnabled();
		}
		Assertions.assertTrue(pageErrors.isEmpty(), () -> "page errors: " + pageErrors);
	}

	private static Locator field(Page page, String label) {
		return page.locator("mat-form-field")
				.filter(new Locator.FilterOptions().setHas(page.getByLabel(label,
						new Page.GetByLabelOptions().setExact(true))));
	}

	private static Locator button(Page page, String name) {
		return page.getByRole(AriaRole.BUTTON, new Page.GetByRoleOptions().setName(name));
	}

	private static Locator indicator(Page page) {
		return page.locator("mat-toolbar .run-indicator");
	}
}
