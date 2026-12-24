package com.SE.Vibe.Coding_Base.web;

import java.io.IOException;

import org.springframework.context.annotation.Configuration;
import org.springframework.core.io.Resource;
import org.springframework.util.StringUtils;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
import org.springframework.web.servlet.resource.PathResourceResolver;

/**
 * Serves the single-page application. A path that is neither an API path nor a
 * file path belongs to the UI router, so it is answered with {@code index.html}.
 */
@Configuration
public class SpaWebConfig implements WebMvcConfigurer {

	@Override
	public void addResourceHandlers(ResourceHandlerRegistry registry) {
		registry.addResourceHandler("/**")
				.addResourceLocations("classpath:/static/")
				.resourceChain(false)
				.addResolver(new IndexFallbackResolver());
	}

	private static final class IndexFallbackResolver extends PathResourceResolver {

		@Override
		protected Resource getResource(String resourcePath, Resource location) throws IOException {
			if (isApiPath(resourcePath)) {
				return null;
			}
			Resource file = super.getResource(resourcePath, location);
			if (file != null || isFilePath(resourcePath)) {
				return file;
			}
			return super.getResource("index.html", location);
		}

		private static boolean isApiPath(String path) {
			// "./api" and "runs/../api" name API paths too.
			String resolved = StringUtils.cleanPath(path);
			return resolved.equals("api") || resolved.startsWith("api/");
		}

		/** A file path is one whose last segment contains a dot. */
		private static boolean isFilePath(String path) {
			return path.indexOf('.', path.lastIndexOf('/') + 1) >= 0;
		}
	}
}
