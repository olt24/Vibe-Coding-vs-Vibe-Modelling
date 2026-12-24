package com.SE.Vibe.Coding_Base.monitoring;

import java.util.LinkedHashMap;
import java.util.Map;

/**
 * A monitored machine (SRS Table 5.1). Subclasses add the attributes of their type
 * (Table 3.1). All attributes start at the initial values of Table 3.1.
 */
public abstract class MonitoringMachine {

	private volatile Long id;
	private volatile String machineId;
	private volatile String name;
	private volatile String displayName;
	private volatile String mqttTopic;
	private volatile MachineState state = MachineState.STOPPED;
	private volatile double temperature;
	private volatile int rpm;
	private volatile double co2PerEvent;
	private volatile double electricityKwhPerEvent;
	private volatile String lastMaintenance = "Never";
	private volatile String maintenanceDue = "Unknown";
	private volatile int lineIndex;
	private volatile int registrationIndex;

	/** Type-specific attributes as column name to value (database column names). */
	public abstract Map<String, Object> typeColumns();

	/** Sets the type-specific attributes from column values (the inverse of typeColumns). */
	public abstract void restoreTypeColumns(Map<String, Object> columns);

	/** The configured type name (for example SortingLine). */
	public abstract String type();

	/** Database columns plus values for the attributes every machine has. */
	public Map<String, Object> commonColumns() {
		Map<String, Object> c = new LinkedHashMap<>();
		c.put("machine_id", machineId);
		c.put("type", type());
		c.put("name", name);
		c.put("display_name", displayName);
		c.put("mqtt_topic", mqttTopic);
		c.put("state", state.name());
		c.put("temperature", temperature);
		c.put("rpm", rpm);
		c.put("co2_per_event", co2PerEvent);
		c.put("electricity_kwh_per_event", electricityKwhPerEvent);
		c.put("last_maintenance", lastMaintenance);
		c.put("maintenance_due", maintenanceDue);
		c.put("line_index", lineIndex);
		c.put("registration_index", registrationIndex);
		return c;
	}

	public void restoreCommonColumns(Map<String, Object> c) {
		machineId = (String) c.get("MACHINE_ID");
		name = (String) c.get("NAME");
		displayName = (String) c.get("DISPLAY_NAME");
		mqttTopic = (String) c.get("MQTT_TOPIC");
		state = MachineState.valueOf((String) c.get("STATE"));
		temperature = ((Number) c.get("TEMPERATURE")).doubleValue();
		rpm = ((Number) c.get("RPM")).intValue();
		co2PerEvent = ((Number) c.get("CO2_PER_EVENT")).doubleValue();
		electricityKwhPerEvent = ((Number) c.get("ELECTRICITY_KWH_PER_EVENT")).doubleValue();
		lastMaintenance = (String) c.get("LAST_MAINTENANCE");
		maintenanceDue = (String) c.get("MAINTENANCE_DUE");
		lineIndex = ((Number) c.get("LINE_INDEX")).intValue();
		registrationIndex = ((Number) c.get("REGISTRATION_INDEX")).intValue();
	}

	protected static boolean bool(Map<String, Object> c, String column) {
		return Boolean.TRUE.equals(c.get(column));
	}

	protected static int integer(Map<String, Object> c, String column) {
		Object v = c.get(column);
		return v == null ? 0 : ((Number) v).intValue();
	}

	protected static double decimal(Map<String, Object> c, String column) {
		Object v = c.get(column);
		return v == null ? 0 : ((Number) v).doubleValue();
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getMachineId() {
		return machineId;
	}

	public void setMachineId(String machineId) {
		this.machineId = machineId;
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public String getDisplayName() {
		return displayName;
	}

	public void setDisplayName(String displayName) {
		this.displayName = displayName;
	}

	public String getMqttTopic() {
		return mqttTopic;
	}

	public void setMqttTopic(String mqttTopic) {
		this.mqttTopic = mqttTopic;
	}

	public MachineState getState() {
		return state;
	}

	public void setState(MachineState state) {
		this.state = state;
	}

	public double getTemperature() {
		return temperature;
	}

	public void setTemperature(double temperature) {
		this.temperature = temperature;
	}

	public int getRpm() {
		return rpm;
	}

	public void setRpm(int rpm) {
		this.rpm = rpm;
	}

	public double getCo2PerEvent() {
		return co2PerEvent;
	}

	public void setCo2PerEvent(double co2PerEvent) {
		this.co2PerEvent = co2PerEvent;
	}

	public double getElectricityKwhPerEvent() {
		return electricityKwhPerEvent;
	}

	public void setElectricityKwhPerEvent(double electricityKwhPerEvent) {
		this.electricityKwhPerEvent = electricityKwhPerEvent;
	}

	public String getLastMaintenance() {
		return lastMaintenance;
	}

	public void setLastMaintenance(String lastMaintenance) {
		this.lastMaintenance = lastMaintenance;
	}

	public String getMaintenanceDue() {
		return maintenanceDue;
	}

	public void setMaintenanceDue(String maintenanceDue) {
		this.maintenanceDue = maintenanceDue;
	}

	public int getLineIndex() {
		return lineIndex;
	}

	public void setLineIndex(int lineIndex) {
		this.lineIndex = lineIndex;
	}

	public int getRegistrationIndex() {
		return registrationIndex;
	}

	public void setRegistrationIndex(int registrationIndex) {
		this.registrationIndex = registrationIndex;
	}
}
