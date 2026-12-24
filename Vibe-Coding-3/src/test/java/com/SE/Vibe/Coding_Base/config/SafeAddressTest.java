package com.SE.Vibe.Coding_Base.config;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.junit.jupiter.params.provider.ValueSource;

import com.SE.Vibe.Coding_Base.persistence.Database;

/** MAI-1 and SEC-3: credentials written into an address are never shown. */
class SafeAddressTest {

	@ParameterizedTest
	@CsvSource(delimiter = '|', value = {
			"tcp://alice:hunter2@broker:1883            | tcp://***@broker:1883",
			"tcp://alice@broker:1883                    | tcp://***@broker:1883",
			"ssl://:hunter2@10.0.0.5:8883               | ssl://***@10.0.0.5:8883",
			// A password may hold the characters that separate the parts of an address.
			"tcp://alice:p@ss@broker:1883               | tcp://***@broker:1883",
			"tcp://alice:pa/ss?w#rd@broker:1883         | tcp://***@broker:1883",
			"ws://broker/mqtt?token=abc123              | ws://broker/mqtt?***",
			"wss://u:p@broker/mqtt?key=k#part           | wss://***@broker/mqtt?***",
			"ws://broker/mqtt#secret                    | ws://broker/mqtt#***",
			"alice:hunter2@broker:1883                  | ***@broker:1883",
			"jdbc:h2:file:/data/ftdt;PASSWORD=hunter2   | jdbc:h2:file:/data/ftdt;PASSWORD=***",
			"jdbc:h2:mem:x;user=alice;Password=a\\;b;MODE=PostgreSQL | jdbc:h2:mem:x;user=***;Password=***;MODE=PostgreSQL",
			"jdbc:h2:file:./d;CIPHER=AES;FILE_PWD=p@ss;ACCESS_TOKEN=t | jdbc:h2:file:./d;CIPHER=AES;FILE_PWD=***;ACCESS_TOKEN=***",
			"jdbc:h2:tcp://alice:hunter2@db:9092/ftdt   | jdbc:h2:tcp://***@db:9092/ftdt" })
	void credentialsAreHidden(String address, String shown) {
		assertEquals(shown, SafeAddress.of(address));
		assertTrue(SafeAddress.hasSecrets(address));
	}

	@ParameterizedTest
	@ValueSource(strings = { "tcp://localhost:1883", "tcp://mosquitto:1883", "ssl://broker.example:8883",
			"ws://broker:80/mqtt", "jdbc:h2:file:./data/ftdt;DB_CLOSE_ON_EXIT=FALSE",
			"jdbc:h2:mem:ftdt;DB_CLOSE_DELAY=-1", "", "not an address" })
	void anAddressWithoutCredentialsStaysAsItIs(String address) {
		assertEquals(address, SafeAddress.of(address));
		assertFalse(SafeAddress.hasSecrets(address));
	}

	@Test
	void noAddressIsNone() {
		assertEquals(null, SafeAddress.of(null));
		assertFalse(SafeAddress.hasSecrets(null));
	}

	/** The error of a database that cannot be opened, with everything behind it. */
	@Test
	void theErrorOfAnUnusableDatabaseDoesNotShowItsCredentials() {
		DatabaseProperties properties = new DatabaseProperties();
		properties.setUrl("jdbc:h2:nonsense:/x;USER=dbSecretUser;PASSWORD=dbSecretWord;NO_SUCH_SETTING=1");
		properties.setPassword("configuredSecretWord");

		IllegalStateException failure = assertThrows(IllegalStateException.class, () -> new Database(properties));

		String shown = everything(failure);
		assertTrue(shown.contains("jdbc:h2:nonsense:/x;USER=***;PASSWORD=***"), shown);
		for (String secret : new String[] { "dbSecretUser", "dbSecretWord", "configuredSecretWord" }) {
			assertFalse(shown.contains(secret), shown);
		}
	}

	/** Without credentials in the address, the error keeps saying why. */
	@Test
	void theErrorOfAnUnusableDatabaseWithoutCredentialsSaysWhy() {
		DatabaseProperties properties = new DatabaseProperties();
		properties.setUrl("jdbc:h2:file:./x;NO_SUCH_SETTING=1");

		IllegalStateException failure = assertThrows(IllegalStateException.class, () -> new Database(properties));

		assertTrue(failure.getCause() != null && failure.getMessage().contains("NO_SUCH_SETTING"),
				failure.getMessage());
	}

	/** The messages and the printed stack trace, with every cause. */
	static String everything(Throwable failure) {
		java.io.StringWriter text = new java.io.StringWriter();
		failure.printStackTrace(new java.io.PrintWriter(text));
		return text.toString();
	}
}
