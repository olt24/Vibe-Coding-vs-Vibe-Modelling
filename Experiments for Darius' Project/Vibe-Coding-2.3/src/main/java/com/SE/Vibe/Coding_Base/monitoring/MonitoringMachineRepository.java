package com.SE.Vibe.Coding_Base.monitoring;

import java.sql.PreparedStatement;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;
import org.springframework.stereotype.Repository;

@Repository
public class MonitoringMachineRepository {

	private final JdbcTemplate jdbc;

	public MonitoringMachineRepository(JdbcTemplate jdbc) {
		this.jdbc = jdbc;
	}

	private static Map<String, Object> columns(MonitoringMachine m) {
		Map<String, Object> all = new LinkedHashMap<>(m.commonColumns());
		all.putAll(m.typeColumns());
		return all;
	}

	/** Inserts the machine and sets its generated identifier. */
	public void insert(MonitoringMachine m) {
		Map<String, Object> cols = columns(m);
		String sql = "INSERT INTO monitoring_machine (" + String.join(", ", cols.keySet()) + ") VALUES ("
				+ String.join(", ", cols.keySet().stream().map(k -> "?").toList()) + ")";
		KeyHolder keys = new GeneratedKeyHolder();
		jdbc.update(con -> {
			PreparedStatement ps = con.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS);
			int i = 1;
			for (Object v : cols.values()) {
				ps.setObject(i++, v);
			}
			return ps;
		}, keys);
		Number key = (Number) keys.getKeys().get("ID");
		m.setId(key.longValue());
	}

	/**
	 * Synchronized so that reading the live machine and writing its row happen as one step: the ingest thread and a
	 * maintenance transfer both store machines, and the later write must carry the newer values.
	 */
	public synchronized void update(MonitoringMachine m) {
		Map<String, Object> cols = columns(m);
		String sql = "UPDATE monitoring_machine SET "
				+ String.join(", ", cols.keySet().stream().map(k -> k + " = ?").toList()) + " WHERE id = ?";
		List<Object> args = new ArrayList<>(cols.values());
		args.add(m.getId());
		jdbc.update(sql, args.toArray());
	}

	public List<MonitoringMachine> findAll() {
		return jdbc.query("SELECT * FROM monitoring_machine ORDER BY id", (rs, row) -> {
			Map<String, Object> c = new LinkedHashMap<>();
			var meta = rs.getMetaData();
			for (int i = 1; i <= meta.getColumnCount(); i++) {
				c.put(meta.getColumnLabel(i).toUpperCase(), rs.getObject(i));
			}
			MonitoringMachine m = MachineTypes.create((String) c.get("TYPE"));
			m.setId(((Number) c.get("ID")).longValue());
			m.restoreCommonColumns(c);
			m.restoreTypeColumns(c);
			return m;
		});
	}

	public void deleteAll() {
		jdbc.update("DELETE FROM monitoring_machine");
	}
}
