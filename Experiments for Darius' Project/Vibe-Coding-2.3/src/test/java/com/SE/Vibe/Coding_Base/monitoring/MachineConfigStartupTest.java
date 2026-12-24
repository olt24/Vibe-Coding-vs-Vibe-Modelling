package com.SE.Vibe.Coding_Base.monitoring;

import static org.junit.jupiter.api.Assertions.*;

import com.SE.Vibe.Coding_Base.VibeCodingBaseApplication;
import com.SE.Vibe.Coding_Base.config.MachineConfigException;
import com.SE.Vibe.Coding_Base.config.MachineConfigFailureAnalyzer;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.UUID;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.springframework.boot.WebApplicationType;
import org.springframework.boot.builder.SpringApplicationBuilder;
import org.springframework.context.ConfigurableApplicationContext;

class MachineConfigStartupTest {

	@TempDir
	Path dir;

	private ConfigurableApplicationContext start(String machinesFile) {
		return new SpringApplicationBuilder(VibeCodingBaseApplication.class)
				.web(WebApplicationType.NONE)
				.run("--dtps.machines-file=" + machinesFile,
						"--spring.datasource.url=jdbc:h2:mem:startup-" + UUID.randomUUID());
	}

	private static Throwable root(Throwable t) {
		while (t.getCause() != null) {
			t = t.getCause();
		}
		return t;
	}

	@Test
	void missingFileStopsStartupWithAClearMessage() {
		Exception ex = assertThrows(Exception.class, () -> start(dir.resolve("nope.json").toString()));
		Throwable cause = root(ex);
		assertInstanceOf(MachineConfigException.class, cause);
		var analysis = new MachineConfigFailureAnalyzer().analyze(ex);
		assertNotNull(analysis);
		assertTrue(analysis.getDescription().contains("nope.json"), analysis.getDescription());
		assertTrue(analysis.getDescription().contains("does not exist"), analysis.getDescription());
	}

	@Test
	void invalidFileStopsStartup() throws Exception {
		Path f = dir.resolve("bad.json");
		Files.writeString(f, "{\"baseTopic\":\"b/\",\"types\":[{\"type\":\"HighBay\",\"co2PerEvent\":1,\"electricityKwhPerEvent\":1,\"instances\":[]}]}");
		Exception ex = assertThrows(Exception.class, () -> start(f.toString()));
		assertTrue(root(ex).getMessage().contains("type HighBay has no instances"), root(ex).getMessage());
	}

	@Test
	void changingAFactorInTheFileChangesTheServedValueAfterRestart() throws Exception {
		String template = Files.readString(Path.of("config/machines.json"));
		Path f = dir.resolve("machines.json");
		Files.writeString(f, template);
		try (var ctx = start(f.toString())) {
			assertEquals(0.8, ctx.getBean(MachineRegistry.class).findAllInRegistrationOrder().get(0).getCo2PerEvent());
		}
		Files.writeString(f, template.replace("\"co2PerEvent\": 0.8", "\"co2PerEvent\": 9.9"));
		try (var ctx = start(f.toString())) {
			assertEquals(9.9, ctx.getBean(MachineRegistry.class).findAllInRegistrationOrder().get(0).getCo2PerEvent());
		}
	}
}
