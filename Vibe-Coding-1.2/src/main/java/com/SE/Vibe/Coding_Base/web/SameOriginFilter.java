package com.SE.Vibe.Coding_Base.web;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.Set;

import javax.servlet.FilterChain;
import javax.servlet.ServletException;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.cors.CorsUtils;
import org.springframework.web.filter.OncePerRequestFilter;

/**
 * Refuses a request that could change something when a page of another origin sends it. FT-DT has no
 * login (SEC-1), so without this any web page open in a browser on the network could start and stop runs.
 * The same protection as {@code /ws} has. Tools such as curl send no {@code Origin} and are not affected.
 *
 * <p>It looks at every path, so that no unusual spelling of an API path can get past it.
 */
@Component
public class SameOriginFilter extends OncePerRequestFilter {

	private static final Set<String> CHANGING = Set.of("POST", "PUT", "PATCH", "DELETE");

	@Override
	protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain)
			throws ServletException, IOException {
		// Compares the Origin header, if there is one, with the scheme, host and port of the request.
		if (CHANGING.contains(request.getMethod()) && CorsUtils.isCorsRequest(request)) {
			response.setStatus(HttpStatus.FORBIDDEN.value());
			response.setContentType(MediaType.APPLICATION_JSON_VALUE);
			response.getOutputStream().write("{\"message\":\"Requests from pages of other sites are not allowed.\"}"
					.getBytes(StandardCharsets.UTF_8));
			return;
		}
		chain.doFilter(request, response);
	}
}
