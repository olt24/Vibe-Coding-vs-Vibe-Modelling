/* (c) https://github.com/MontiCore/monticore */

package dtps.simulation;

/** What a successful transition does to a slot's internal attributes (SRS Table 4.1). */
@jsweet.lang.Erased
public enum Effect {
  NONE,
  /** itemGrabbed true */
  GRAB,
  /** itemGrabbed false */
  RELEASE,
  /** multi-processing: light, item and saw off, turntable at VACUUM */
  RESET_OVEN_AND_TABLE,
  /** itemInOven true */
  LOAD_OVEN,
  /** ovenLight true */
  LIGHT_ON,
  /** ovenLight and itemInOven false */
  UNLOAD_OVEN,
  /** turntablePosition VACUUM */
  TABLE_TO_VACUUM,
  /** turntablePosition SAW, sawRunning true */
  START_SAW,
  /** sawRunning false, turntablePosition BELT */
  STOP_SAW_AND_TURN_TO_BELT,
  /** high bay: cantilever empty, crane at HOME */
  RESET_CRANE,
  /** cranePosition CONVEYOR */
  CRANE_TO_CONVEYOR,
  /** itemOnCantilever true */
  PICK,
  /** cranePosition RACK */
  CRANE_TO_RACK,
  /** itemOnCantilever false, one more stored item */
  STORE,
  /** cranePosition HOME */
  CRANE_HOME
}
