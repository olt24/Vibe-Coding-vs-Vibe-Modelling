package com.SE.Vibe.Coding_Base.scheduling;

import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.sql.Timestamp;
import java.util.List;
import java.util.Optional;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.stereotype.Repository;

/** Hand-written SQL for the table schedule. */
@Repository
public class ScheduleRepository {

	private final JdbcTemplate jdbc;

	public ScheduleRepository(JdbcTemplate jdbc) {
		this.jdbc = jdbc;
	}

	public long insert(Schedule s) {
		GeneratedKeyHolder keys = new GeneratedKeyHolder();
		jdbc.update(con -> {
			PreparedStatement ps = con.prepareStatement("INSERT INTO schedule (description, machine, duration, duration_unit, "
					+ "repeat_every, repeat_unit, start_time, exact_time_specified, apply_to_monitoring) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
					Statement.RETURN_GENERATED_KEYS);
			ps.setString(1, s.description());
			ps.setString(2, s.machine());
			ps.setInt(3, s.duration());
			ps.setString(4, s.durationUnit());
			ps.setInt(5, s.repeatEvery());
			ps.setString(6, s.repeatUnit());
			ps.setTimestamp(7, Timestamp.valueOf(s.startTime()));
			ps.setBoolean(8, s.exactTimeSpecified());
			ps.setBoolean(9, s.applyToMonitoring());
			return ps;
		}, keys);
		return keys.getKey().longValue();
	}

	/** All schedules in creation order. */
	public List<Schedule> findAll() {
		return jdbc.query("SELECT * FROM schedule ORDER BY id", (rs, n) -> schedule(rs));
	}

	public Optional<Schedule> findById(long id) {
		return jdbc.query("SELECT * FROM schedule WHERE id = ?", (rs, n) -> schedule(rs), id).stream().findFirst();
	}

	/** Writes all fields of an existing schedule; false if there is none with that id. */
	public boolean update(Schedule s) {
		return jdbc.update("UPDATE schedule SET description = ?, machine = ?, duration = ?, duration_unit = ?, repeat_every = ?, "
				+ "repeat_unit = ?, start_time = ?, exact_time_specified = ?, apply_to_monitoring = ? WHERE id = ?",
				s.description(), s.machine(), s.duration(), s.durationUnit(), s.repeatEvery(), s.repeatUnit(),
				Timestamp.valueOf(s.startTime()), s.exactTimeSpecified(), s.applyToMonitoring(), s.id()) > 0;
	}

	public boolean delete(long id) {
		return jdbc.update("DELETE FROM schedule WHERE id = ?", id) > 0;
	}

	private static Schedule schedule(ResultSet rs) throws SQLException {
		return new Schedule(rs.getLong("id"), rs.getString("description"), rs.getString("machine"), rs.getInt("duration"),
				rs.getString("duration_unit"), rs.getInt("repeat_every"), rs.getString("repeat_unit"),
				rs.getTimestamp("start_time").toLocalDateTime(), rs.getBoolean("exact_time_specified"),
				rs.getBoolean("apply_to_monitoring"));
	}
}
