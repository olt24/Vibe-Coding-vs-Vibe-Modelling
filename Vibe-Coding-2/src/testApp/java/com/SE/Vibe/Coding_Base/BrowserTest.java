package com.SE.Vibe.Coding_Base;

import java.util.ArrayList;
import java.util.List;

import com.microsoft.playwright.Browser;
import com.microsoft.playwright.BrowserContext;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.Playwright;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.BeforeEach;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.test.annotation.DirtiesContext;

/**
 * Base of the browser tests: the application on a random port with an in-memory
 * database and MQTT disabled, and a fresh headless browser page for each test.
 */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT, properties = {
		"ftdt.mqtt.enabled=false",
		"ftdt.db.url=jdbc:h2:mem:testapp-${random.uuid};DB_CLOSE_DELAY=-1" })
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_EACH_TEST_METHOD)
abstract class BrowserTest {

	private static Playwright playwright;
	private static Browser browser;

	@LocalServerPort
	private int port;

	private BrowserContext context;

	private final List<BrowserContext> freshContexts = new ArrayList<>();

	protected Page page;

	/** Uncaught errors of the page; a working view has none. */
	protected final List<String> pageErrors = new ArrayList<>();

	@BeforeAll
	static void startBrowser() {
		playwright = Playwright.create();
		browser = playwright.chromium().launch();
	}

	@AfterAll
	static void stopBrowser() {
		playwright.close();
	}

	@BeforeEach
	void openPage() {
		context = newContext();
		pageErrors.clear();
		page = watched(context.newPage());
	}

	@AfterEach
	void closePage() {
		freshContexts.forEach(BrowserContext::close);
		freshContexts.clear();
		context.close();
	}

	/** @return a page in a new browser context, which has nothing cached; its errors count as the page's */
	protected Page freshPage() {
		BrowserContext fresh = newContext();
		freshContexts.add(fresh);
		return watched(fresh.newPage());
	}

	private BrowserContext newContext() {
		return browser.newContext(new Browser.NewContextOptions().setBaseURL("http://localhost:" + port));
	}

	private Page watched(Page watched) {
		watched.onPageError(pageErrors::add);
		watched.onConsoleMessage(message -> {
			if ("error".equals(message.type())) {
				pageErrors.add(message.text());
			}
		});
		return watched;
	}
}
