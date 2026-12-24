package com.SE.Vibe.Coding_Base.web;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.SpringBootTest.WebEnvironment;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

/** Runs against the test-only page in {@code src/test/resources/static}, which shadows the UI. */
@SpringBootTest(webEnvironment = WebEnvironment.RANDOM_PORT)
class UiHostingTest {

	private static final String PAGE_MARKER = "<title>test-index</title>";

	@Autowired
	private TestRestTemplate http;

	@ParameterizedTest
	@ValueSource(strings = { "/", "/index.html", "/simulation", "/tracking", "/runs", "/runs/", "/runs/compare",
			"/runs/42", "/no-such-view", "/apix", "/error" })
	void uiPathsReturnTheApplicationWithoutLogin(String path) {
		ResponseEntity<String> response = http.getForEntity(path, String.class);

		assertEquals(HttpStatus.OK, response.getStatusCode());
		assertNotNull(response.getBody());
		assertTrue(response.getBody().contains(PAGE_MARKER), response.getBody());
		assertTrue(response.getHeaders().getOrEmpty(HttpHeaders.WWW_AUTHENTICATE).isEmpty());
	}

	@ParameterizedTest
	@ValueSource(strings = { "/missing.js", "/assets/missing.png", "/runs/missing.css", "/api/does-not-exist" })
	void missingFilesAndApiPathsDoNotReturnTheApplication(String path) {
		ResponseEntity<String> response = http.getForEntity(path, String.class);

		assertEquals(HttpStatus.NOT_FOUND, response.getStatusCode());
		assertTrue(response.getBody() == null || !response.getBody().contains(PAGE_MARKER), response.getBody());
	}

	@Test
	void apiPathsAreNeverUiRoutes() {
		// Guards the resolver on its own, independently of the API catch-all controller.
		assertEquals(false, UiHostingConfig.isUiRoute("api"));
		assertEquals(false, UiHostingConfig.isUiRoute("api/unknown"));
		assertEquals(true, UiHostingConfig.isUiRoute("runs/7"));
	}
}
