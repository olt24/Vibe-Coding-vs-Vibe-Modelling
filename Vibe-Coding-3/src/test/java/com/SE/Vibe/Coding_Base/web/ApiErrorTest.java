package com.SE.Vibe.Coding_Base.web;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.List;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;

/** Runs against a real port because MockMvc skips the container's error dispatch. */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
class ApiErrorTest {

	@Autowired
	private TestRestTemplate http;

	@LocalServerPort
	private int port;

	@ParameterizedTest
	@ValueSource(strings = { "/api", "/api/", "/api/unknown", "/api/a/b", "/api/a/file.js" })
	void unknownApiPathIsJson404(String path) {
		for (MediaType accept : List.of(MediaType.APPLICATION_JSON, MediaType.TEXT_HTML, MediaType.ALL)) {
			assertJsonError(exchange(HttpMethod.GET, path, accept), HttpStatus.NOT_FOUND, "Not Found");
		}
	}

	@Test
	void wrongMethodIsJson405() {
		assertJsonError(exchange(HttpMethod.POST, "/api/status", MediaType.APPLICATION_JSON),
				HttpStatus.METHOD_NOT_ALLOWED, "Method Not Allowed");
	}

	@Test
	void errorPathRequestedDirectlyIsJson404() {
		assertJsonError(exchange(HttpMethod.GET, "/error", MediaType.TEXT_HTML), HttpStatus.NOT_FOUND,
				"Not Found");
	}

	@Test
	void requestRejectedByTheServerIsJson400() throws Exception {
		// Tomcat refuses an encoded slash before the application sees the request.
		assertRawJsonError("GET", "/api/%2F", 400, "Bad Request");
	}

	@Test
	void traceIsJson405() throws Exception {
		assertRawJsonError("TRACE", "/api/status", 405, "Method Not Allowed");
	}

	@Test
	void unacceptableMediaTypeIsJson406() {
		assertJsonError(exchange(HttpMethod.GET, "/api/status", MediaType.TEXT_XML), HttpStatus.NOT_ACCEPTABLE,
				"Not Acceptable");
	}

	/** Sends the path exactly as written, without any client-side re-encoding. */
	private void assertRawJsonError(String method, String path, int status, String message)
			throws IOException, InterruptedException {
		HttpRequest request = HttpRequest.newBuilder(URI.create("http://localhost:" + port + path))
				.method(method, HttpRequest.BodyPublishers.noBody())
				.build();
		HttpResponse<String> response = HttpClient.newHttpClient().send(request, HttpResponse.BodyHandlers.ofString());

		assertEquals(status, response.statusCode());
		assertEquals("application/json",
				response.headers().firstValue("Content-Type").orElse("").split(";")[0]);
		assertEquals("{\"message\":\"" + message + "\"}", response.body());
	}

	private ResponseEntity<String> exchange(HttpMethod method, String path, MediaType accept) {
		HttpHeaders headers = new HttpHeaders();
		headers.setAccept(List.of(accept));
		return http.exchange(path, method, new HttpEntity<>(headers), String.class);
	}

	private static void assertJsonError(ResponseEntity<String> response, HttpStatus status, String message) {
		assertEquals(status, response.getStatusCode());
		assertEquals(MediaType.APPLICATION_JSON, response.getHeaders().getContentType());
		assertEquals("{\"message\":\"" + message + "\"}", response.getBody());
	}
}
