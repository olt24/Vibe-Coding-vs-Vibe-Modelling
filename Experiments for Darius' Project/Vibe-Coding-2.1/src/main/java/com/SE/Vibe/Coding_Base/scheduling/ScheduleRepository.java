package com.SE.Vibe.Coding_Base.scheduling;

import java.sql.PreparedStatement;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;
import org.springframework.stereotype.Repository;

/** Access to the table of the schedules. */
@Repository
public class ScheduleRepository {

	private static final RowMapper<Schedule> ROW = (row, rowNumber) -> new Schedule(row.getLong("id"),
			row.getString("description"), ScheduleMachine.byKey(row.getString("machine")).orElseThrow(),
			row.getInt("duration"), DurationUnit.byKey(row.getString("duration_unit")).orElseThrow(),
			row.getInt("repeat_every"), RepeatUnit.byKey(row.getString("repeat_unit")).orElseThrow(),
			row.getObject("start_time", LocalDateTime.class), row.getBoolean("exact_time_specified"),
			row.getBoolean("apply_to_monitoring"));

	private final JdbcTemplate jdbc;

	public ScheduleRepository(JdbcTemplate jdbc) {
		this.jdbc = jdbc;
	}

	/** Stores a new schedule and returns it with its identifier. */
	public Schedule insert(Schedule schedule) {
		KeyHolder key = new GeneratedKeyHolder();
		jdbc.update(connection -> {
			PreparedStatement statement = connection.prepareStatement("INSERT INTO schedule (description, machine, "
					+ "duration, duration_unit, repeat_every, repeat_unit, start_time, exact_time_specified, "
					+ "apply_to_monitoring) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)", new String[] { "id" });
			statement.setString(1, schedule.description());
			statement.setString(2, schedule.machine().key());
			statement.setInt(3, schedule.duration());
			statement.setString(4, schedule.durationUnit().key());
			statement.setInt(5, schedule.repeatEvery());
			statement.setString(6, schedule.repeatUnit().key());
			statement.setObject(7, schedule.startTime());
			statement.setBoolean(8, schedule.exactTimeSpecified());
			statement.setBoolean(9, schedule.applyToMonitoring());
			return statement;
		}, key);
		return schedule.withId(key.getKey().longValue());
	}

	public Optional<Schedule> find(long id) {
		return jdbc.query("SELECT * FROM schedule WHERE id = ?", ROW, id).stream().findFirst();
	}

	/** Writes every value of a stored schedule. */
	public void update(Schedule schedule) {
		jdbc.update("UPDATE schedule SET description = ?, machine = ?, duration = ?, duration_unit = ?, "
				+ "repeat_every = ?, repeat_unit = ?, start_time = ?, exact_time_specified = ?, "
				+ "apply_to_monitoring = ? WHERE id = ?", schedule.description(), schedule.machine().key(),
				schedule.duration(), schedule.durationUnit().key(), schedule.repeatEvery(),
				schedule.repeatUnit().key(), schedule.startTime(), schedule.exactTimeSpecified(),
				schedule.applyToMonitoring(), schedule.id());
	}

	/** Returns false if there was no schedule to delete. */
	public boolean delete(long id) {
		return jdbc.update("DELETE FROM schedule WHERE id = ?", id) == 1;
	}

	/** All schedules in creation order. */
	public List<Schedule> findAll() {
		return jdbc.query("SELECT * FROM schedule ORDER BY id", ROW);
	}
}
