package com.SE.Vibe.Coding_Base;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.time.Duration;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

import com.SE.Vibe.Coding_Base.simulation.run.Runs;
import org.junit.jupiter.api.Test;
import org.springframework.boot.SpringApplication;
import org.springframework.context.ConfigurableApplicationContext;

/**
 * SIM-11, on whole applications: each is started anew with an empty database and
 * given the same operations over HTTP.
 */
class SeededApplicationsTest {

	private static final HttpClient CLIENT = HttpClient.newHttpClient();

	/** Fewer than one each minute, as the line cannot always take a new package at once. */
	private static final int PACKAGES = 22;

	/** What the random draws of an application can be seen in. */
	private record Draws(List<String> colours, List<String> suggestions) {
	}

	private static ConfigurableApplicationContext start(String database, String seed) {
		return new SpringApplication(VibeCodingBaseApplication.class).run("--server.port=0",
				"--ftdt.mqtt.enabled=false", "--ftdt.db.url=" + database, seed);
	}

	/** Two runs that reach their durations, each followed by a request for suggestions. */
	private static Draws operate(String seed) throws Exception {
		String database = "jdbc:h2:mem:seed-" + UUID.randomUUID() + ";DB_CLOSE_DELAY=-1";
		try (ConfigurableApplicationContext application = start(database, seed)) {
			String base = "http://localhost:" + application.getEnvironment().getProperty("local.server.port");
			List<String> suggestions = new ArrayList<>();
			// 10 and 20 simulated minutes, which take 1.2 and 2.4 s.
			for (int run = 1; run <= 2; run++) {
				post(base + "/api/simulation/start", Runs.body(0, 0, 10 * run, 500, "1.0", "1.0"), 201);
				awaitTheEnd(base);
				suggestions.add(post(base + "/api/runs/" + run + "/optimize",
						"{\"fixG\":" + (run == 2) + ",\"fixedMachines\":[]}", 200));
			}
			return new Draws(colours(database), suggestions);
		}
	}

	private static String post(String address, String body, int expected) throws Exception {
		HttpResponse<String> response = CLIENT.send(HttpRequest.newBuilder(URI.create(address))
				.header("Content-Type", "application/json")
				.POST(HttpRequest.BodyPublishers.ofString(body))
				.build(), HttpResponse.BodyHandlers.ofString());
		assertThat(response.statusCode()).as(response.body()).isEqualTo(expected);
		return response.body();
	}

	private static void awaitTheEnd(String base) throws Exception {
		Instant deadline = Instant.now().plus(Duration.ofSeconds(30));
		HttpRequest status = HttpRequest.newBuilder(URI.create(base + "/api/simulation")).build();
		while (CLIENT.send(status, HttpResponse.BodyHandlers.ofString()).body().contains("\"running\":true")) {
			assertThat(Instant.now()).as("the run ends by itself").isBefore(deadline);
			Thread.sleep(50);
		}
	}

	/** The colour of every package of every stored run, in the order of creation. */
	private static List<String> colours(String database) throws SQLException {
		try (Connection connection = DriverManager.getConnection(database, "sa", "");
				Statement statement = connection.createStatement();
				ResultSet row = statement.executeQuery(
						"SELECT run_id, package_id, colour FROM run_package ORDER BY run_id, package_id")) {
			List<String> colours = new ArrayList<>();
			while (row.next()) {
				colours.add(row.getInt(1) + "/" + row.getInt(2) + " " + row.getString(3));
			}
			return colours;
		}
	}

	@Test
	void repeatsColoursAndSuggestionsWithTheSameSeedOnly() throws Exception {
		Draws first = operate("--ftdt.random.seed=42");
		// Through the placeholder of the environment variable's name.
		Draws second = operate("--FTDT_RANDOM_SEED=42");
		Draws other = operate("--ftdt.random.seed=43");

		assertThat(first.colours()).hasSize(PACKAGES);
		assertThat(second.colours()).isEqualTo(first.colours());
		assertThat(second.suggestions()).isEqualTo(first.suggestions());
		assertThat(other.colours()).hasSize(PACKAGES).isNotEqualTo(first.colours());
		assertThat(other.suggestions()).doesNotContainAnyElementsOf(first.suggestions());
	}

	/** Alike by chance once in 3 to the 22nd, which is more than 10^10. */
	@Test
	void drawsDifferentlyEachTimeWithoutASeed() throws Exception {
		Draws first = operate("--ftdt.random.seed=");
		Draws second = operate("--ftdt.random.seed=");

		assertThat(second.colours()).hasSize(PACKAGES).isNotEqualTo(first.colours());
	}

	@Test
	void doesNotStartWithASeedThatIsNoWholeNumber() {
		for (String seed : new String[] { "abc", "1.5", "9223372036854775808" }) {
			assertThatThrownBy(() -> start("jdbc:h2:mem:seed-" + UUID.randomUUID(), "--ftdt.random.seed=" + seed))
					.as(seed)
					.hasStackTraceContaining("ftdt.random.seed (FTDT_RANDOM_SEED) must be a whole number");
		}
	}
}
