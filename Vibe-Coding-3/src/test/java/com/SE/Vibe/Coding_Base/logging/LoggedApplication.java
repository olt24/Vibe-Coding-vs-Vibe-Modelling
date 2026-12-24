package com.SE.Vibe.Coding_Base.logging;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;

import com.SE.Vibe.Coding_Base.VibeCodingBaseApplication;
import com.SE.Vibe.Coding_Base.persistence.Database;

import org.springframework.boot.SpringApplication;
import org.springframework.context.ConfigurableApplicationContext;

/**
 * The application in a process of its own, for tests that read what it prints. It takes commands on its
 * input: {@code break} makes storing the results of runs fail, {@code mend} makes it work again, and
 * {@code quit}, or the end of the input, shuts the application down orderly, which a test cannot do
 * from outside on every system.
 */
public final class LoggedApplication {

	private LoggedApplication() {
	}

	public static void main(String[] args) throws IOException, SQLException {
		ConfigurableApplicationContext application = SpringApplication.run(VibeCodingBaseApplication.class, args);
		System.out.println("READY " + application.getEnvironment().getProperty("local.server.port"));
		BufferedReader commands = new BufferedReader(new InputStreamReader(System.in, StandardCharsets.UTF_8));
		for (String command = commands.readLine(); command != null && !command.equals("quit");
				command = commands.readLine()) {
			// A constraint that no result can satisfy, and its removal.
			execute(application.getBean(Database.class), command.equals("break")
					? "ALTER TABLE machine_result ADD CONSTRAINT no_results CHECK (energy_wh < 0) NOCHECK"
					: "ALTER TABLE machine_result DROP CONSTRAINT no_results");
			System.out.println("DONE " + command);
		}
		application.close();
	}

	private static void execute(Database database, String sql) throws SQLException {
		try (Connection connection = database.getConnection();
				PreparedStatement statement = connection.prepareStatement(sql)) {
			statement.execute();
		}
	}
}
