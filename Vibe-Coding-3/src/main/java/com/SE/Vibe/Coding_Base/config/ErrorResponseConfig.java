package com.SE.Vibe.Coding_Base.config;

import javax.servlet.DispatcherType;
import javax.servlet.Filter;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletRequestWrapper;

import com.SE.Vibe.Coding_Base.web.JsonErrorReportValve;

import org.apache.catalina.core.StandardHost;
import org.springframework.boot.web.embedded.tomcat.TomcatServletWebServerFactory;
import org.springframework.boot.web.server.WebServerFactoryCustomizer;
import org.springframework.boot.web.servlet.FilterRegistrationBean;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/** Keeps error responses JSON in the cases the error controller cannot cover on its own. */
@Configuration
public class ErrorResponseConfig {

	/** Replaces Tomcat's HTML error page with {@link JsonErrorReportValve}. */
	@Bean
	WebServerFactoryCustomizer<TomcatServletWebServerFactory> jsonErrorReport() {
		return factory -> factory.addContextCustomizers(context -> ((StandardHost) context.getParent())
				.setErrorReportValveClass(JsonErrorReportValve.class.getName()));
	}

	/**
	 * Renders the error of a TRACE request like that of a GET. Otherwise the servlet appends an echo of
	 * the request to the JSON body. Applies to the error dispatch only.
	 */
	@Bean
	FilterRegistrationBean<Filter> traceErrorFilter() {
		Filter filter = (request, response, chain) -> {
			HttpServletRequest http = (HttpServletRequest) request;
			chain.doFilter("TRACE".equals(http.getMethod()) ? asGet(http) : http, response);
		};
		FilterRegistrationBean<Filter> registration = new FilterRegistrationBean<>(filter);
		registration.setDispatcherTypes(DispatcherType.ERROR);
		return registration;
	}

	private static HttpServletRequest asGet(HttpServletRequest request) {
		return new HttpServletRequestWrapper(request) {
			@Override
			public String getMethod() {
				return "GET";
			}
		};
	}
}
