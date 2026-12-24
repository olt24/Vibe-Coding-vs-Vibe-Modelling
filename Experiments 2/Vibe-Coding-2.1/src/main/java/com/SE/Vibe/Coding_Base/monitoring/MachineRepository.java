package com.SE.Vibe.Coding_Base.monitoring;

import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.function.BiConsumer;
import java.util.function.Function;
import java.util.stream.Collectors;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;
import org.springframework.stereotype.Repository;

/**
 * Access to the table {@code monitoring_machine}, which holds all machine types. Each attribute is bound to
 * its column once, below; the statements are built from these bindings.
 */
@Repository
public class MachineRepository {

	private static final List<Column<MonitoringMachine>> COMMON = List.of(
			text("machine_id", MonitoringMachine::getMachineId, MonitoringMachine::setMachineId),
			integer("line_index", MonitoringMachine::getLineIndex, MonitoringMachine::setLineIndex),
			integer("registration_index", MonitoringMachine::getRegistrationIndex,
					MonitoringMachine::setRegistrationIndex),
			text("name", MonitoringMachine::getName, MonitoringMachine::setName),
			text("display_name", MonitoringMachine::getDisplayName, MonitoringMachine::setDisplayName),
			text("mqtt_topic", MonitoringMachine::getMqttTopic, MonitoringMachine::setMqttTopic),
			text("machine_state", machine -> machine.getState().name(),
					(machine, value) -> machine.setState(MachineState.valueOf(value))),
			decimal("temperature", MonitoringMachine::getTemperature, MonitoringMachine::setTemperature),
			integer("rpm", MonitoringMachine::getRpm, MonitoringMachine::setRpm),
			decimal("co2_per_event", MonitoringMachine::getCo2PerEvent, MonitoringMachine::setCo2PerEvent),
			decimal("electricity_kwh_per_event", MonitoringMachine::getElectricityKwhPerEvent,
					MonitoringMachine::setElectricityKwhPerEvent),
			text("last_maintenance", MonitoringMachine::getLastMaintenance, MonitoringMachine::setLastMaintenance),
			text("maintenance_due", MonitoringMachine::getMaintenanceDue, MonitoringMachine::setMaintenanceDue));

	private static final Map<MachineType, Subtype<?>> SUBTYPES = Map.of(
			MachineType.SORTING_LINE, new Subtype<>(MonitoringSortingLine.class, List.of(
					bool("conveyor_running", MonitoringSortingLine::isConveyorRunning,
							MonitoringSortingLine::setConveyorRunning),
					bool("compressor_running", MonitoringSortingLine::isCompressorRunning,
							MonitoringSortingLine::setCompressorRunning),
					bool("act_red_ejector", MonitoringSortingLine::isActRedEjector,
							MonitoringSortingLine::setActRedEjector))),
			MachineType.VACUUM_GRIPPER, new Subtype<>(MonitoringVacuumGripper.class, List.of(
					bool("act_vertical_up", MonitoringVacuumGripper::isActVerticalUp,
							MonitoringVacuumGripper::setActVerticalUp),
					bool("act_vertical_down", MonitoringVacuumGripper::isActVerticalDown,
							MonitoringVacuumGripper::setActVerticalDown),
					bool("act_rot_right", MonitoringVacuumGripper::isActRotRight,
							MonitoringVacuumGripper::setActRotRight),
					bool("act_rot_left", MonitoringVacuumGripper::isActRotLeft,
							MonitoringVacuumGripper::setActRotLeft),
					bool("act_arm_out", MonitoringVacuumGripper::isActArmOut, MonitoringVacuumGripper::setActArmOut),
					bool("act_arm_in", MonitoringVacuumGripper::isActArmIn, MonitoringVacuumGripper::setActArmIn),
					bool("compressor_on", MonitoringVacuumGripper::isCompressorOn,
							MonitoringVacuumGripper::setCompressorOn),
					bool("valve", MonitoringVacuumGripper::isValve, MonitoringVacuumGripper::setValve),
					decimal("rotation", MonitoringVacuumGripper::getRotation, MonitoringVacuumGripper::setRotation),
					integer("height", MonitoringVacuumGripper::getHeight, MonitoringVacuumGripper::setHeight),
					integer("gripper_forward", MonitoringVacuumGripper::getForward,
							MonitoringVacuumGripper::setForward))),
			MachineType.CONVEYOR_BELT, new Subtype<>(MonitoringConveyorBelt.class, List.of(
					bool("belt_forward", MonitoringConveyorBelt::isForward, MonitoringConveyorBelt::setForward),
					bool("conveyor_running", MonitoringConveyorBelt::isConveyorRunning,
							MonitoringConveyorBelt::setConveyorRunning))),
			MachineType.MULTI_PROCESSING, new Subtype<>(MonitoringMultiProcessing.class, List.of(
					bool("conveyor_running", MonitoringMultiProcessing::isConveyorRunning,
							MonitoringMultiProcessing::setConveyorRunning),
					bool("act_oven_inward", MonitoringMultiProcessing::isActOvenInward,
							MonitoringMultiProcessing::setActOvenInward),
					bool("sens_oven", MonitoringMultiProcessing::isSensOven, MonitoringMultiProcessing::setSensOven),
					bool("oven_light", MonitoringMultiProcessing::isOvenLight,
							MonitoringMultiProcessing::setOvenLight),
					bool("act_gripper_to_oven", MonitoringMultiProcessing::isActGripperToOven,
							MonitoringMultiProcessing::setActGripperToOven),
					bool("sens_turntable_pos_vacuum", MonitoringMultiProcessing::isSensTurntablePosVacuum,
							MonitoringMultiProcessing::setSensTurntablePosVacuum),
					bool("act_rot_clockwise", MonitoringMultiProcessing::isActRotClockwise,
							MonitoringMultiProcessing::setActRotClockwise),
					bool("sens_turntable_pos_saw", MonitoringMultiProcessing::isSensTurntablePosSaw,
							MonitoringMultiProcessing::setSensTurntablePosSaw),
					bool("act_saw", MonitoringMultiProcessing::isActSaw, MonitoringMultiProcessing::setActSaw),
					bool("conveyor_forward", MonitoringMultiProcessing::isConveyorForward,
							MonitoringMultiProcessing::setConveyorForward),
					bool("compressor", MonitoringMultiProcessing::isCompressor,
							MonitoringMultiProcessing::setCompressor))),
			MachineType.HIGH_BAY, new Subtype<>(MonitoringHighBay.class, List.of(
					bool("act_down", MonitoringHighBay::isActDown, MonitoringHighBay::setActDown),
					bool("act_up", MonitoringHighBay::isActUp, MonitoringHighBay::setActUp),
					bool("act_cantilever_forward", MonitoringHighBay::isActCantileverForward,
							MonitoringHighBay::setActCantileverForward),
					bool("act_cantilever_backward", MonitoringHighBay::isActCantileverBackward,
							MonitoringHighBay::setActCantileverBackward))));

	private final JdbcTemplate jdbc;

	public MachineRepository(JdbcTemplate jdbc) {
		this.jdbc = jdbc;
	}

	/** Stores a new machine and sets its generated identifier. */
	public void insert(MonitoringMachine machine) {
		List<Column<MonitoringMachine>> columns = columnsOf(machine);
		String sql = "INSERT INTO monitoring_machine (" + join(columns, Column::name) + ") VALUES ("
				+ String.join(", ", Collections.nCopies(columns.size(), "?")) + ")";
		KeyHolder key = new GeneratedKeyHolder();
		jdbc.update(connection -> {
			PreparedStatement statement = connection.prepareStatement(sql, new String[] { "id" });
			int index = 1;
			for (Column<MonitoringMachine> column : columns) {
				statement.setObject(index++, column.value().apply(machine));
			}
			return statement;
		}, key);
		machine.setId(key.getKey().longValue());
	}

	/** Writes the current attributes of a stored machine. */
	public void update(MonitoringMachine machine) {
		List<Column<MonitoringMachine>> columns = columnsOf(machine);
		String sql = "UPDATE monitoring_machine SET " + join(columns, column -> column.name() + " = ?")
				+ " WHERE id = ?";
		List<Object> values = new ArrayList<>();
		columns.forEach(column -> values.add(column.value().apply(machine)));
		values.add(machine.getId());
		jdbc.update(sql, values.toArray());
	}

	/** The stored machines as new objects, in line order. */
	public List<MonitoringMachine> findAllInLineOrder() {
		return jdbc.query("SELECT * FROM monitoring_machine ORDER BY line_index", (row, rowNumber) -> read(row));
	}

	private static MonitoringMachine read(ResultSet row) throws SQLException {
		MonitoringMachine machine = typeOf(row.getString("name")).newMachine();
		machine.setId(row.getLong("id"));
		for (Column<MonitoringMachine> column : columnsOf(machine)) {
			column.reader().read(machine, row, column.name());
		}
		return machine;
	}

	private static MachineType typeOf(String name) {
		return MachineType.byName(name)
				.orElseThrow(() -> new IllegalStateException("Unknown machine type in the database: " + name));
	}

	private static List<Column<MonitoringMachine>> columnsOf(MonitoringMachine machine) {
		List<Column<MonitoringMachine>> columns = new ArrayList<>(COMMON);
		columns.addAll(SUBTYPES.get(typeOf(machine.getName())).asMachineColumns());
		return columns;
	}

	private static String join(List<Column<MonitoringMachine>> columns,
			Function<Column<MonitoringMachine>, String> text) {
		return columns.stream().map(text).collect(Collectors.joining(", "));
	}

	private interface Reader<M> {
		void read(M machine, ResultSet row, String column) throws SQLException;
	}

	private record Column<M>(String name, Function<M, Object> value, Reader<M> reader) {
	}

	/** The columns that only one machine type uses. */
	private record Subtype<M extends MonitoringMachine>(Class<M> type, List<Column<M>> columns) {

		List<Column<MonitoringMachine>> asMachineColumns() {
			return columns.stream().map(this::asMachineColumn).collect(Collectors.toList());
		}

		private Column<MonitoringMachine> asMachineColumn(Column<M> column) {
			return new Column<>(column.name(),
					machine -> column.value().apply(type.cast(machine)),
					(machine, row, name) -> column.reader().read(type.cast(machine), row, name));
		}
	}

	private static <M> Column<M> text(String name, Function<M, String> get, BiConsumer<M, String> set) {
		return new Column<>(name, get::apply, (machine, row, column) -> set.accept(machine, row.getString(column)));
	}

	private static <M> Column<M> integer(String name, Function<M, Integer> get, BiConsumer<M, Integer> set) {
		return new Column<>(name, get::apply, (machine, row, column) -> set.accept(machine, row.getInt(column)));
	}

	private static <M> Column<M> decimal(String name, Function<M, Double> get, BiConsumer<M, Double> set) {
		return new Column<>(name, get::apply, (machine, row, column) -> set.accept(machine, row.getDouble(column)));
	}

	private static <M> Column<M> bool(String name, Function<M, Boolean> get, BiConsumer<M, Boolean> set) {
		return new Column<>(name, get::apply, (machine, row, column) -> set.accept(machine, row.getBoolean(column)));
	}
}
