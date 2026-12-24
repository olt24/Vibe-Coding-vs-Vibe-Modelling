package com.SE.Vibe.Coding_Base.persistence;

import java.lang.reflect.Proxy;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;

import org.slf4j.Logger;

/** A logger that notes the level and message pattern of each entry. */
final class RecordingLogger {

	final List<String> entries = new CopyOnWriteArrayList<>();

	final Logger logger = (Logger) Proxy.newProxyInstance(Logger.class.getClassLoader(),
			new Class<?>[] { Logger.class }, (proxy, method, arguments) -> {
				if (List.of("info", "warn", "error").contains(method.getName())) {
					entries.add(method.getName() + " " + arguments[0]);
				}
				return method.getReturnType() == boolean.class ? false : null;
			});

	long count(String level) {
		return entries.stream().filter(entry -> entry.startsWith(level + " ")).count();
	}
}
