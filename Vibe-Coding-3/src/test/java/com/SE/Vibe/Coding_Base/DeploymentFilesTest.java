package com.SE.Vibe.Coding_Base;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.Map;
import java.util.Set;

import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;
import org.yaml.snakeyaml.Yaml;

/** The fixed points of the deployment files. Needs no Docker. */
class DeploymentFilesTest {

	private static Map<String, Object> services;
	private static Map<String, Object> volumes;

	@BeforeAll
	@SuppressWarnings("unchecked")
	static void readComposeFile() throws IOException {
		try (InputStream file = Files.newInputStream(Path.of("compose.yaml"))) {
			Map<String, Object> compose = new Yaml().load(file);
			// A fixed project name could be another project's, whose volumes "down -v" would then remove.
			assertEquals(Set.of("services", "volumes"), compose.keySet());
			services = (Map<String, Object>) compose.get("services");
			volumes = (Map<String, Object>) compose.get("volumes");
		}
	}

	@Test
	void runsBrokerBackendAndReplayWithTheirPorts() {
		assertEquals(Set.of("mosquitto", "backend", "replay"), services.keySet());
		assertEquals("eclipse-mosquitto:2.0.18", service("mosquitto").get("image"));
		assertEquals(List.of("1883:1883"), service("mosquitto").get("ports"));
		assertEquals(List.of("8080:8080"), service("backend").get("ports"));
	}

	@Test
	void theBackendKeepsItsDatabaseInAVolumeOfThisProject() {
		assertEquals("jdbc:h2:file:/data/ftdt;DB_CLOSE_ON_EXIT=FALSE", environment("backend").get("FTDT_DB_URL"));
		assertEquals(List.of("ftdt-data:/data"), service("backend").get("volumes"));
		// Declared without options: no fixed name and not external, so it belongs to this project alone.
		assertEquals(Set.of("ftdt-data"), volumes.keySet());
		assertEquals(null, volumes.get("ftdt-data"));
	}

	/** Time to end and store an active simulation run before Docker kills the backend. */
	@Test
	void theBackendGetsTimeToStoreAnActiveRunWhenItIsStopped() {
		assertEquals("60s", service("backend").get("stop_grace_period"));
	}

	@Test
	void theBrokerLeavesNoAnonymousVolumes() {
		// The two folders that the broker image declares as volumes.
		assertEquals(List.of("/mosquitto/data", "/mosquitto/log"), service("mosquitto").get("tmpfs"));
	}

	@Test
	void onlyTheReplayDependsOnTheProfileThatEnvEnables() throws IOException {
		assertEquals(List.of("replay"), service("replay").get("profiles"));
		assertEquals(null, service("mosquitto").get("profiles"));
		assertEquals(null, service("backend").get("profiles"));
		assertEquals(List.of("COMPOSE_PROFILES=replay"), settings(".env"));
	}

	@Test
	void theBackendDefaultsToTheBundledBrokerAndCanBePointedElsewhere() {
		assertEquals("${FTDT_MQTT_URL:-tcp://mosquitto:1883}", environment("backend").get("FTDT_MQTT_URL"));
		assertEquals("${FTDT_MQTT_USERNAME:-}", environment("backend").get("FTDT_MQTT_USERNAME"));
		assertEquals("${FTDT_MQTT_PASSWORD:-}", environment("backend").get("FTDT_MQTT_PASSWORD"));
	}

	/** SIM-11: the seed reaches the backend from the shell or .env, and is empty if set in neither. */
	@Test
	void theBackendGetsTheRandomSeedWhenOneIsSet() {
		assertEquals("${FTDT_RANDOM_SEED:-}", environment("backend").get("FTDT_RANDOM_SEED"));
	}

	@Test
	void theReplayCanOnlyPublishToTheBundledBroker() {
		// A literal: no variable can redirect it to the line's broker.
		assertEquals("tcp://mosquitto:1883", environment("replay").get("REPLAY_BROKER_URL"));
		assertEquals("${REPLAY_REPETITIONS:-1000000}", environment("replay").get("REPLAY_REPETITIONS"));
		assertEquals(List.of("./material/simple_process.csv:" + environment("replay").get("REPLAY_FILE") + ":ro"),
				service("replay").get("volumes"));
	}

	@Test
	void ownImagesUseTheProjectTagAndAreNeverPulled() throws IOException {
		String build = Files.readString(Path.of("build.gradle"));
		assertTrue(build.contains("ext.ftdtImageTag = 'vibe-coding-3'"));
		for (String name : List.of("backend", "replay")) {
			assertEquals("ftdt-" + name + ":vibe-coding-3", service(name).get("image"));
			assertEquals("never", service(name).get("pull_policy"));
		}
	}

	@Test
	void theBrokerAcceptsAnonymousClientsAndQueuesEnough() throws IOException {
		assertEquals(List.of("listener 1883", "allow_anonymous true", "max_queued_messages 100000",
				"max_inflight_messages 1000"), settings("mosquitto/mosquitto.conf"));
	}

	@SuppressWarnings("unchecked")
	private static Map<String, Object> service(String name) {
		return (Map<String, Object>) services.get(name);
	}

	@SuppressWarnings("unchecked")
	private static Map<String, Object> environment(String service) {
		return (Map<String, Object>) service(service).get("environment");
	}

	/** The lines of a file without comments and blank lines. */
	private static List<String> settings(String file) throws IOException {
		return Files.readAllLines(Path.of(file), StandardCharsets.UTF_8).stream()
				.map(String::trim)
				.filter(line -> !line.isEmpty() && !line.startsWith("#"))
				.toList();
	}
}
