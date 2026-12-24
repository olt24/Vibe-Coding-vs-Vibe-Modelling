package com.SE.Vibe.Coding_Base.ingestion;

import java.lang.reflect.Proxy;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;

import org.slf4j.Logger;
import org.slf4j.helpers.MessageFormatter;

/**
 * Collects what is logged, all levels and the warnings and errors apart. SLF4J Simple keeps the
 * stream it started with, so its output cannot be captured reliably.
 */
public final class RecordingLogger {

	public final List<String> warnings = new ArrayList<>();
	public final List<String> infos = new CopyOnWriteArrayList<>();
	public final List<String> allLines = new CopyOnWriteArrayList<>();

	public final Logger logger = (Logger) Proxy.newProxyInstance(Logger.class.getClassLoader(),
			new Class<?>[] { Logger.class }, (proxy, method, arguments) -> {
				if (List.of("trace", "debug", "info", "warn", "error").contains(method.getName())) {
					allLines.add(render(arguments));
				}
				if (method.getName().equals("info")) {
					infos.add(render(arguments));
				}
				if (method.getName().equals("warn") || method.getName().equals("error")) {
					warnings.add(render(arguments));
				}
				return method.getReturnType() == boolean.class ? Boolean.FALSE : null;
			});

	private static String render(Object[] arguments) {
		List<Object> values = new ArrayList<>();
		for (int i = 1; i < arguments.length; i++) {
			if (arguments[i] instanceof Object[] several) {
				values.addAll(List.of(several));
			} else {
				values.add(arguments[i]);
			}
		}
		return MessageFormatter.arrayFormat((String) arguments[0], values.toArray()).getMessage();
	}
}
