package com.SE.Vibe.Coding_Base.scheduling;

import java.sql.PreparedStatement;
import java.sql.Statement;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;
import org.springframework.stereotype.Repository;

/** Hand-written SQL for schedules. */
@Repository
public class ScheduleRepository {

	private static final RowMapper<Schedule> ROW = (rs, row) -> new Schedule(rs.getLong("id"), rs.getString("description"),
			rs.getString("machine"), rs.getInt("duration"), rs.getString("duration_unit"), rs.getInt("repeat_every"),
			rs.getString("repeat_unit"), rs.getObject("start_time", LocalDateTime.class),
			rs.getBoolean("exact_time_specified"), rs.getBoolean("apply_to_monitoring"));

	private final JdbcTemplate jdbc;

	public ScheduleRepository(JdbcTemplate jdbc) {
		this.jdbc = jdbc;
	}

	/** Stores a new schedule and returns it with its generated identifier. */
	public Schedule insert(Schedule s) {
		KeyHolder keys = new GeneratedKeyHolder();
		jdbc.update(con -> {
			PreparedStatement ps = con.prepareStatement("INSERT INTO schedule (description, machine, duration, duration_unit,"
					+ " repeat_every, repeat_unit, start_time, exact_time_specified, apply_to_monitoring)"
					+ " VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)", Statement.RETURN_GENERATED_KEYS);
			ps.setString(1, s.description());
			ps.setString(2, s.machine());
			ps.setInt(3, s.duration());
			ps.setString(4, s.durationUnit());
			ps.setInt(5, s.repeatEvery());
			ps.setString(6, s.repeatUnit());
			ps.setObject(7, s.startTime());
			ps.setBoolean(8, s.exactTimeSpecified());
			ps.setBoolean(9, s.applyToMonitoring());
			return ps;
		}, keys);
		return new Schedule(keys.getKey().longValue(), s.description(), s.machine(), s.duration(), s.durationUnit(),
				s.repeatEvery(), s.repeatUnit(), s.startTime(), s.exactTimeSpecified(), s.applyToMonitoring());
	}

	/** All schedules in creation order. */
	public List<Schedule> findAll() {
		return jdbc.query("SELECT * FROM schedule ORDER BY id", ROW);
	}

	public Optional<Schedule> find(long id) {
		return jdbc.query("SELECT * FROM schedule WHERE id = ?", ROW, id).stream().findFirst();
	}

	public void update(Schedule s) {
		jdbc.update("UPDATE schedule SET description = ?, machine = ?, duration = ?, duration_unit = ?, repeat_every = ?,"
				+ " repeat_unit = ?, start_time = ?, exact_time_specified = ?, apply_to_monitoring = ? WHERE id = ?",
				s.description(), s.machine(), s.duration(), s.durationUnit(), s.repeatEvery(), s.repeatUnit(), s.startTime(),
				s.exactTimeSpecified(), s.applyToMonitoring(), s.scheduleId());
	}

	/** Returns false when there was no such schedule. */
	public boolean delete(long id) {
		return jdbc.update("DELETE FROM schedule WHERE id = ?", id) > 0;
	}
}
