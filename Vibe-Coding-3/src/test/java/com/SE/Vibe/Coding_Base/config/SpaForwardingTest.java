package com.SE.Vibe.Coding_Base.config;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.List;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;

/**
 * Uses the stand-in page in {@code src/test/resources/static}, which precedes the Angular build on the
 * test classpath. No request carries credentials.
 */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
class SpaForwardingTest {

	private static final String TEST_PAGE = "ftdt-test-page";

	@Autowired
	private TestRestTemplate http;

	@ParameterizedTest
	@ValueSource(strings = { "/", "/index.html", "/simulation", "/runs/42", "/runs/compare", "/runs/", "/apix" })
	void uiPathGetsTheApplicationPage(String path) {
		ResponseEntity<String> response = exchange(HttpMethod.GET, path);

		assertEquals(HttpStatus.OK, response.getStatusCode());
		assertTrue(response.getBody().contains(TEST_PAGE), response.getBody());
		assertNull(response.getHeaders().getFirst(HttpHeaders.WWW_AUTHENTICATE));
	}

	@ParameterizedTest
	@ValueSource(strings = { "/missing.js", "/assets/missing.png", "/runs/missing.css", "/api/unknown" })
	void missingFileOrApiPathIsNotThePage(String path) {
		ResponseEntity<String> response = exchange(HttpMethod.GET, path);

		assertEquals(HttpStatus.NOT_FOUND, response.getStatusCode());
		assertFalse(response.getBody().contains(TEST_PAGE));
	}

	@Test
	void postToUiPathIsAnError() {
		ResponseEntity<String> response = exchange(HttpMethod.POST, "/runs");

		assertEquals(HttpStatus.METHOD_NOT_ALLOWED, response.getStatusCode());
		assertFalse(response.getBody().contains(TEST_PAGE));
	}

	@Test
	void statusNeedsNoCredentials() {
		ResponseEntity<String> response = exchange(HttpMethod.GET, "/api/status");

		assertEquals(HttpStatus.OK, response.getStatusCode());
		assertTrue(response.getBody().startsWith("{\"status\":\"UP\""), response.getBody());
		assertNull(response.getHeaders().getFirst(HttpHeaders.WWW_AUTHENTICATE));
	}

	private ResponseEntity<String> exchange(HttpMethod method, String path) {
		HttpHeaders headers = new HttpHeaders();
		headers.setAccept(List.of(MediaType.TEXT_HTML, MediaType.ALL));
		return http.exchange(path, method, new HttpEntity<>(headers), String.class);
	}
}
