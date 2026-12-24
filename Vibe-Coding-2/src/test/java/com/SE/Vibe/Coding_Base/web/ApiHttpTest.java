package com.SE.Vibe.Coding_Base.web;

import static org.assertj.core.api.Assertions.assertThat;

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

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
class ApiHttpTest {

	@Autowired
	private TestRestTemplate http;

	@Test
	void statusReportsUpWithoutCredentials() {
		ResponseEntity<String> response = http.getForEntity("/api/status", String.class);

		assertThat(response.getStatusCode()).isEqualTo(HttpStatus.OK);
		assertThat(response.getBody()).isEqualTo(
				"{\"status\":\"UP\",\"mqtt\":{\"connected\":false,\"received\":0,\"applied\":0,\"ignored\":0}}");
		assertThat(response.getHeaders()).doesNotContainKeys(HttpHeaders.WWW_AUTHENTICATE, HttpHeaders.LOCATION);
	}

	@ParameterizedTest
	@ValueSource(strings = { "/api", "/api/", "/api/unknown", "/api/unknown/deeper", "/api/index.html" })
	void unknownApiPathIsAJsonNotFound(String path) {
		assertJsonError(exchange(HttpMethod.GET, path, MediaType.ALL), HttpStatus.NOT_FOUND, "Not Found");
	}

	@Test
	void unknownApiPathIsJsonForABrowser() {
		assertJsonError(exchange(HttpMethod.GET, "/api/unknown", MediaType.TEXT_HTML),
				HttpStatus.NOT_FOUND, "Not Found");
	}

	@Test
	void unknownApiPathIsNotFoundForOtherMethods() {
		assertJsonError(exchange(HttpMethod.POST, "/api/unknown", MediaType.ALL),
				HttpStatus.NOT_FOUND, "Not Found");
	}

	@Test
	void wrongMethodOnAKnownPathExposesOnlyAMessage() {
		assertJsonError(exchange(HttpMethod.POST, "/api/status", MediaType.ALL),
				HttpStatus.METHOD_NOT_ALLOWED, "Method Not Allowed");
	}

	private ResponseEntity<String> exchange(HttpMethod method, String path, MediaType accept) {
		HttpHeaders headers = new HttpHeaders();
		headers.setAccept(List.of(accept));
		return http.exchange(path, method, new HttpEntity<>(headers), String.class);
	}

	private static void assertJsonError(ResponseEntity<String> response, HttpStatus status, String message) {
		assertThat(response.getStatusCode()).isEqualTo(status);
		assertThat(response.getHeaders().getContentType()).isNotNull();
		assertThat(response.getHeaders().getContentType().isCompatibleWith(MediaType.APPLICATION_JSON)).isTrue();
		assertThat(response.getBody()).isEqualTo("{\"message\":\"" + message + "\"}");
	}
}
