package com.SE.Vibe.Coding_Base.monitoring;

/** A monitored machine (Table 5.1). Subtypes add the attributes of Table 3.1. */
public abstract class MonitoringMachine {

	private Long id;
	private String machineId;
	private int lineIndex;
	private int registrationIndex;
	private String name;
	private String displayName;
	private String mqttTopic;
	private MachineState state = MachineState.STOPPED;
	private double temperature;
	private int rpm;
	private double co2PerEvent;
	private double electricityKwhPerEvent;
	private String lastMaintenance = "Never";
	private String maintenanceDue = "Unknown";

	public Long getId() { return id; }
	public void setId(Long id) { this.id = id; }
	public String getMachineId() { return machineId; }
	public void setMachineId(String machineId) { this.machineId = machineId; }
	public int getLineIndex() { return lineIndex; }
	public void setLineIndex(int lineIndex) { this.lineIndex = lineIndex; }
	public int getRegistrationIndex() { return registrationIndex; }
	public void setRegistrationIndex(int registrationIndex) { this.registrationIndex = registrationIndex; }
	/** The machine type, as in Table 3.2. */
	public String getName() { return name; }
	public void setName(String name) { this.name = name; }
	public String getDisplayName() { return displayName; }
	public void setDisplayName(String displayName) { this.displayName = displayName; }
	public String getMqttTopic() { return mqttTopic; }
	public void setMqttTopic(String mqttTopic) { this.mqttTopic = mqttTopic; }
	public MachineState getState() { return state; }
	public void setState(MachineState state) { this.state = state; }
	public double getTemperature() { return temperature; }
	public void setTemperature(double temperature) { this.temperature = temperature; }
	public int getRpm() { return rpm; }
	public void setRpm(int rpm) { this.rpm = rpm; }
	public double getCo2PerEvent() { return co2PerEvent; }
	public void setCo2PerEvent(double co2PerEvent) { this.co2PerEvent = co2PerEvent; }
	public double getElectricityKwhPerEvent() { return electricityKwhPerEvent; }
	public void setElectricityKwhPerEvent(double v) { this.electricityKwhPerEvent = v; }
	public String getLastMaintenance() { return lastMaintenance; }
	public void setLastMaintenance(String lastMaintenance) { this.lastMaintenance = lastMaintenance; }
	public String getMaintenanceDue() { return maintenanceDue; }
	public void setMaintenanceDue(String maintenanceDue) { this.maintenanceDue = maintenanceDue; }
}
