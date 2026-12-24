package com.SE.Vibe.Coding_Base.web;

import static org.assertj.core.api.Assertions.assertThat;

import java.net.URI;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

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

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
class UiHostingHttpTest {

	private static final String APP_ELEMENT = "<app-root>";

	@Autowired
	private TestRestTemplate http;

	@ParameterizedTest
	@ValueSource(strings = { "/", "/runs", "/runs/42", "/runs/compare", "/no/such/view", "/apis", "/runs/v1.5/details" })
	void uiPathsLoadTheApplicationWithoutCredentials(String path) {
		ResponseEntity<String> response = get(path);

		assertThat(response.getStatusCode()).isEqualTo(HttpStatus.OK);
		assertThat(response.getBody()).contains(APP_ELEMENT).contains("<base href=\"/\">");
		assertThat(response.getHeaders().getContentType().isCompatibleWith(MediaType.TEXT_HTML)).isTrue();
		assertThat(response.getHeaders()).doesNotContainKeys(HttpHeaders.WWW_AUTHENTICATE, HttpHeaders.LOCATION);
	}

	@Test
	void theScriptsOfTheApplicationAreServed() {
		Matcher script = Pattern.compile("<script src=\"(main-[^\"]+\\.js)\"").matcher(get("/").getBody());
		assertThat(script.find()).isTrue();

		ResponseEntity<String> response = get("/" + script.group(1));

		assertThat(response.getStatusCode()).isEqualTo(HttpStatus.OK);
		assertThat(response.getBody()).doesNotContain(APP_ELEMENT + "</app-root>");
		assertThat(response.getHeaders().getContentType().toString()).contains("javascript");
	}

	@ParameterizedTest
	@ValueSource(strings = { "/missing.js", "/media/missing.woff2", "/runs/missing.css" })
	void missingFilesAreNotFound(String path) {
		ResponseEntity<String> response = get(path);

		assertThat(response.getStatusCode()).isEqualTo(HttpStatus.NOT_FOUND);
		assertThat(response.getBody()).isEqualTo("{\"message\":\"Not Found\"}");
	}

	@ParameterizedTest
	@ValueSource(strings = { "/api", "/api/", "/api/runs/42", "/api/index.html" })
	void apiPathsNeverReturnTheApplication(String path) {
		ResponseEntity<String> response = get(path);

		assertThat(response.getStatusCode()).isEqualTo(HttpStatus.NOT_FOUND);
		assertThat(response.getBody()).doesNotContain(APP_ELEMENT);
	}

	@ParameterizedTest
	@ValueSource(strings = { "/./api/unknown", "/runs/../api/unknown", "/runs/%2e%2e/api/unknown", "/x/%2E%2E/api" })
	void apiPathsWithDotSegmentsNeverReturnTheApplication(String path) {
		// A complete URI keeps the dot segments and their encoding as written.
		URI uri = URI.create(http.getRootUri() + path);

		ResponseEntity<String> response = http.getForEntity(uri, String.class);

		assertThat(response.getStatusCode()).isEqualTo(HttpStatus.NOT_FOUND);
		assertThat(response.getBody()).isEqualTo("{\"message\":\"Not Found\"}");
	}

	/** Asks for HTML, as a browser does when it opens a page. */
	private ResponseEntity<String> get(String path) {
		HttpHeaders headers = new HttpHeaders();
		headers.setAccept(List.of(MediaType.TEXT_HTML, MediaType.ALL));
		return http.exchange(path, HttpMethod.GET, new HttpEntity<>(headers), String.class);
	}
}
