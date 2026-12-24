package com.SE.Vibe.Coding_Base.simulation.engine;

import static org.assertj.core.api.Assertions.assertThat;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Stream;

import org.junit.jupiter.api.Test;

/**
 * The model depends on nothing but plain Java collections and numbers: no
 * framework, clock, input or output, thread or generator of its own (PLAN.md
 * Decision "Simulation algorithm"). So it gives the same on every host.
 */
class PureModelTest {

	private static final Path SOURCES = Path.of("src/main/java/com/SE/Vibe/Coding_Base/simulation/engine");

	/** Every package a source may name, as an import or written out. */
	private static final Pattern QUALIFIED = Pattern.compile("\\b(?:java|javax|org|com|io|net)\\.[\\w.]+");
	private static final Pattern ALLOWED = Pattern.compile(
			"java\\.math\\..+|java\\.util\\.(function\\..+|[A-Z]\\w*(\\..+)?)"
					+ "|com\\.SE\\.Vibe\\.Coding_Base\\.(simulation\\.engine(\\..+)?|twin\\.(Machine|PackageColor|TwinState))");
	/** Parts of java.util that bring time or threads, and other ways to reach outside. */
	private static final Pattern FORBIDDEN = Pattern.compile(
			"\\b(System|Runtime|Thread|synchronized|volatile|Timer|TimerTask|Date|Calendar|Instant|Clock|Scanner"
					+ "|Formatter|ThreadLocalRandom|SecureRandom|ServiceLoader|parallelStream|parallel)\\b"
					+ "|Math\\.random|new Random\\b");

	/** @return what a source uses that the model must not */
	private static List<String> violations(String source) {
		// Comments are text, not use.
		String code = source.replaceAll("(?s)/\\*.*?\\*/", " ").replaceAll("//[^\\n]*", " ");
		List<String> found = new ArrayList<>();
		code.lines().filter(line -> !line.startsWith("package ")).forEach(line -> {
			Matcher qualified = QUALIFIED.matcher(line);
			while (qualified.find()) {
				if (!ALLOWED.matcher(qualified.group()).matches()) {
					found.add(qualified.group());
				}
			}
			Matcher forbidden = FORBIDDEN.matcher(line);
			while (forbidden.find()) {
				found.add(forbidden.group());
			}
		});
		return found;
	}

	@Test
	void usesNoFrameworkClockInputOutputOrThread() throws IOException {
		try (Stream<Path> files = Files.list(SOURCES)) {
			List<Path> sources = files.filter(file -> file.toString().endsWith(".java")).toList();

			assertThat(sources).extracting(file -> file.getFileName().toString())
					.contains("SimulationEngine.java", "ModelRules.java", "EnergyMeter.java");
			for (Path source : sources) {
				assertThat(violations(Files.readString(source))).as(source.getFileName().toString()).isEmpty();
			}
		}
	}

	@Test
	void findsSuchAUse() {
		for (String use : List.of("import org.springframework.stereotype.Component;", "import java.time.Duration;",
				"long now = System.nanoTime();", "java.io.File file;", "import java.util.concurrent.Executor;",
				"new Thread(run).start();", "synchronized void step() {", "double x = Math.random();",
				"Random random = new Random();", "import com.SE.Vibe.Coding_Base.twin.LiveTwinStore;",
				"import org.slf4j.Logger;", "java.util.Timer timer;")) {
			assertThat(violations(use)).as(use).isNotEmpty();
		}
		assertThat(violations("// uses System.nanoTime() never\nimport java.util.List;\n")).isEmpty();
	}
}
