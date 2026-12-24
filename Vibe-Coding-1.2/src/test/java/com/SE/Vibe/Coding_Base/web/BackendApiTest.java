package com.SE.Vibe.Coding_Base.web;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.SpringBootTest.WebEnvironment;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.core.env.Environment;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;

@SpringBootTest(webEnvironment = WebEnvironment.RANDOM_PORT)
class BackendApiTest {

	@Autowired
	private TestRestTemplate http;

	@Test
	void statusIsUpWithoutCredentials() {
		ResponseEntity<String> response = http.getForEntity("/api/status", String.class);

		assertEquals(HttpStatus.OK, response.getStatusCode());
		assertEquals(
				"{\"status\":\"UP\",\"mqtt\":{\"connected\":false,\"received\":0,\"applied\":0,\"ignored\":0}}",
				response.getBody());
		assertTrue(response.getHeaders().getOrEmpty(HttpHeaders.WWW_AUTHENTICATE).isEmpty());
	}

	@Autowired
	private Environment environment;

	@Test
	void unknownApiPathIsNotFoundForPatch() throws Exception {
		URI uri = URI.create("http://localhost:" + environment.getProperty("local.server.port") + "/api/does-not-exist");
		HttpRequest request = HttpRequest.newBuilder(uri).method("PATCH", HttpRequest.BodyPublishers.noBody()).build();

		HttpResponse<String> response = HttpClient.newHttpClient().send(request, HttpResponse.BodyHandlers.ofString());

		assertEquals(404, response.statusCode());
		assertEquals("{\"message\":\"Not found\"}", response.body());
	}

	@ParameterizedTest
	@CsvSource({
			"GET, /api",
			"GET, /api/",
			"GET, /api/does-not-exist",
			"GET, /api/a/b/c",
			"GET, /api/file.js",
			"POST, /api/does-not-exist",
			"POST, /api/a/b/c",
			"PUT, /api/does-not-exist",
			"DELETE, /api/does-not-exist",
			"OPTIONS, /api",
			"OPTIONS, /api/does-not-exist"
	})
	void unknownApiPathIsNotFoundAndNeverTheUi(String method, String path) {
		HttpHeaders headers = new HttpHeaders();
		// A browser navigation asks for HTML; the answer must still be the JSON error.
		headers.set(HttpHeaders.ACCEPT, "text/html,*/*");

		ResponseEntity<String> response = http.exchange(path, HttpMethod.valueOf(method),
				new HttpEntity<>(headers), String.class);

		assertEquals(HttpStatus.NOT_FOUND, response.getStatusCode());
		assertTrue(MediaType.APPLICATION_JSON.isCompatibleWith(response.getHeaders().getContentType()));
		assertEquals("{\"message\":\"Not found\"}", response.getBody());
	}
}
