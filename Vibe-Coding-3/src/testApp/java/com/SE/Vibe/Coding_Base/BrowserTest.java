package com.SE.Vibe.Coding_Base;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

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

/**
 * A headless Chromium against the application on a random port, with an in-memory database and MQTT
 * switched off. Every page is watched for requests to other hosts, failed responses and errors.
 */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
abstract class BrowserTest {

	private static Playwright playwright;
	private static Browser browser;

	@LocalServerPort
	int port;

	private BrowserContext context;
	Page page;

	final List<String> webSockets = new ArrayList<>();
	private final List<String> externalRequests = new ArrayList<>();
	private final List<String> failedResponses = new ArrayList<>();
	private final List<String> errors = new ArrayList<>();

	@BeforeAll
	static void startBrowser() {
		playwright = Playwright.create();
		browser = playwright.chromium().launch();
	}

	@AfterAll
	static void stopBrowser() {
		if (playwright != null) {
			playwright.close();
		}
	}

	@BeforeEach
	void openPage() {
		context = browser.newContext();
		page = openWatchedPage();
	}

	/** A further tab in the same browser, watched like the first. */
	Page openWatchedPage() {
		Page page = context.newPage();
		page.onRequest(request -> {
			if (!request.url().startsWith(origin() + "/") && !request.url().startsWith("data:")) {
				externalRequests.add(request.url());
			}
		});
		page.onResponse(response -> {
			if (response.status() >= 400) {
				failedResponses.add(response.status() + " " + response.url());
			}
		});
		page.onWebSocket(socket -> webSockets.add(socket.url()));
		page.onPageError(errors::add);
		page.onConsoleMessage(message -> {
			if (message.type().equals("error")) {
				errors.add(message.text());
			}
		});
		return page;
	}

	@AfterEach
	void closePage() {
		context.close();
	}

	String origin() {
		return "http://localhost:" + port;
	}

	/**
	 * Like {@link #assertNothingWentWrong()}, for a test in which the backend is expected to refuse exactly
	 * one request. The browser reports it as a failed response and as an error in the console.
	 */
	void assertNothingWentWrongBesidesOneRefusal(int status, String path) {
		assertEquals(List.of(), externalRequests, "requests to other hosts");
		assertEquals(List.of(status + " " + origin() + path), failedResponses, "failed responses");
		assertEquals(1, errors.size(), () -> "errors in the page: " + errors);
		assertTrue(errors.get(0).startsWith("Failed to load resource") && errors.get(0).contains(" " + status + " "),
				() -> "the error in the page: " + errors);
	}

	/**
	 * The same for what a view loads when it is opened. It loads once more when the push connection then
	 * tells it the run state, so the backend may be asked, and refuse, twice. Whether it is depends on
	 * which of the two answers comes first. More often than that would be a view that keeps loading.
	 */
	void assertNothingWentWrongBesidesARefusedView(int status, String path) {
		assertEquals(List.of(), externalRequests, "requests to other hosts");
		String refusal = status + " " + origin() + path;
		assertTrue(failedResponses.equals(List.of(refusal)) || failedResponses.equals(List.of(refusal, refusal)),
				() -> "failed responses: " + failedResponses);
		assertTrue(errors.size() >= 1 && errors.size() <= 2, () -> "errors in the page: " + errors);
		assertTrue(errors.stream().allMatch(
				error -> error.startsWith("Failed to load resource") && error.contains(" " + status + " ")),
				() -> "errors in the page: " + errors);
	}

	void assertNothingWentWrong() {
		assertEquals(List.of(), externalRequests, "requests to other hosts");
		assertEquals(List.of(), failedResponses, "failed responses");
		assertEquals(List.of(), errors, "errors in the page");
	}
}
