package com.SE.Vibe.Coding_Base.config;

import java.io.IOException;

import org.springframework.context.annotation.Configuration;
import org.springframework.core.io.Resource;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
import org.springframework.web.servlet.resource.PathResourceResolver;

/**
 * Serves the Angular build from {@code classpath:/static/}. A GET for a path that names no file is a UI
 * route and gets the application page, except under {@code /api}. Controllers take precedence.
 */
@Configuration
public class SpaWebConfig implements WebMvcConfigurer {

	private static final String APP_PAGE = "index.html";

	@Override
	public void addResourceHandlers(ResourceHandlerRegistry registry) {
		registry.addResourceHandler("/**")
				.addResourceLocations("classpath:/static/")
				.resourceChain(false)
				.addResolver(new SpaResourceResolver());
	}

	private static boolean isUiRoute(String path) {
		if (path.equals("api") || path.startsWith("api/")) {
			return false;
		}
		String lastSegment = path.substring(path.lastIndexOf('/') + 1);
		return !lastSegment.contains(".");
	}

	private static final class SpaResourceResolver extends PathResourceResolver {

		@Override
		protected Resource getResource(String resourcePath, Resource location) throws IOException {
			Resource file = super.getResource(resourcePath, location);
			if (file != null || !isUiRoute(resourcePath)) {
				return file;
			}
			return super.getResource(APP_PAGE, location);
		}
	}
}
