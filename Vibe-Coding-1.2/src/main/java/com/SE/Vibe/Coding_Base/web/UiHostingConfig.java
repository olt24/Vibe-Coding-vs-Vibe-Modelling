package com.SE.Vibe.Coding_Base.web;

import java.io.IOException;

import org.springframework.context.annotation.Configuration;
import org.springframework.core.io.Resource;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
import org.springframework.web.servlet.resource.PathResourceResolver;

/**
 * Serves the Angular build from {@code classpath:/static/}. A GET for a path that is neither a
 * file nor under {@code /api} gets {@code index.html}, so that UI deep links work.
 */
@Configuration
public class UiHostingConfig implements WebMvcConfigurer {

	@Override
	public void addResourceHandlers(ResourceHandlerRegistry registry) {
		registry.addResourceHandler("/**")
				.addResourceLocations("classpath:/static/")
				.resourceChain(false)
				.addResolver(new IndexFallbackResolver());
	}

	/** Tells whether a path relative to the root names a UI view rather than a file or the API. */
	static boolean isUiRoute(String path) {
		if (path.equals("api") || path.startsWith("api/")) {
			return false;
		}
		String trimmed = path.endsWith("/") ? path.substring(0, path.length() - 1) : path;
		String lastSegment = trimmed.substring(trimmed.lastIndexOf('/') + 1);
		return !lastSegment.contains(".");
	}

	private static final class IndexFallbackResolver extends PathResourceResolver {

		@Override
		protected Resource getResource(String resourcePath, Resource location) throws IOException {
			Resource file = super.getResource(resourcePath, location);
			if (file != null || !isUiRoute(resourcePath)) {
				return file;
			}
			return super.getResource("index.html", location);
		}
	}
}
