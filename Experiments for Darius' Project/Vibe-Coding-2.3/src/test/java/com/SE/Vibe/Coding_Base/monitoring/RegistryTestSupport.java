package com.SE.Vibe.Coding_Base.monitoring;

import java.util.Random;
import java.util.UUID;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.datasource.embedded.EmbeddedDatabaseBuilder;
import org.springframework.jdbc.datasource.embedded.EmbeddedDatabaseType;

/** Builds a registry on its own in-memory database, without a Spring context. */
public final class RegistryTestSupport {

	private RegistryTestSupport() {
	}

	public static MonitoringMachineRepository repository() {
		var db = new EmbeddedDatabaseBuilder().setType(EmbeddedDatabaseType.H2)
				.setName("test-" + UUID.randomUUID()).addScript("schema.sql").build();
		return new MonitoringMachineRepository(new JdbcTemplate(db));
	}

	/** Registers on a given repository (register() clears it first), so loops need only one database. */
	public static MachineRegistry registry(String file, long seed, MonitoringMachineRepository repository) {
		MachineRegistry r = new MachineRegistry(file, repository, new Random(seed));
		r.register();
		return r;
	}

	public static MachineRegistry registry(String file, long seed) {
		MachineRegistry r = new MachineRegistry(file, repository(), new Random(seed));
		r.register();
		return r;
	}
}
