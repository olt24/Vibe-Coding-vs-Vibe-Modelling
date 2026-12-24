package com.SE.Vibe.Coding_Base.ingestion;

import java.lang.reflect.Proxy;
import java.util.ArrayList;
import java.util.List;

import org.slf4j.Logger;
import org.slf4j.helpers.MessageFormatter;

/**
 * A logger that keeps warnings and errors. SLF4J Simple holds on to the original error stream, so
 * its output cannot be captured.
 */
final class RecordingLog {

	final List<String> warnings = new ArrayList<>();

	final Logger logger = (Logger) Proxy.newProxyInstance(Logger.class.getClassLoader(),
			new Class<?>[] { Logger.class }, (proxy, method, arguments) -> {
				if (method.getName().equals("warn") || method.getName().equals("error")) {
					Object[] values = new Object[arguments.length - 1];
					System.arraycopy(arguments, 1, values, 0, values.length);
					if (values.length == 1 && values[0] instanceof Object[] varargs) {
						values = varargs;
					}
					warnings.add(MessageFormatter.arrayFormat((String) arguments[0], values).getMessage());
				}
				return method.getReturnType() == boolean.class ? false : null;
			});
}
