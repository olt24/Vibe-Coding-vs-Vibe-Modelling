/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { SlotInternals.Turntable } from 'dtps/simulation/SlotInternals/Turntable';
import { SlotInternals.Crane } from 'dtps/simulation/SlotInternals/Crane';

/**
 * Creates and changes the domain objects of runs. Values are set only where they differ, so that clients are
 * told about changes only. Callers hold {@link dtps.DomainWriter#LOCK}.
 * @class
 */
export class RunObjects {
    constructor() {
    }

    /**
     * A RUNNING run with its configuration and its slots, none of which has started.
     * @param {RunRequest} request
     * @param {number} seed
     * @param {string} startTime
     * @return {Simulation}
     */
    static async create(request: RunRequest, seed: number, startTime: string): Promise<Simulation> {
        const config: SimConfig = await RunObjects.config(request, seed, "");
        const simulation: Simulation = <any>(RunObjects.required<any>((await (await DtpsManager.simulationBuilder()).simulationId("").name(request.simulationName()).state(SimulationState.RUNNING).failureReason("").fullSimulation(request.allMachines()).machineKeys((await request.storedMachineKeys())).startTime(startTime).duration(0).totalConsumption(0).avgConsumption(0).countMachines((await request.slots()).size()).config(config).build()), "run"));
        await simulation.setSimulationId$java_lang_String(/* valueOf */String(simulation.getGemId()).toString());
        for await(let type of (await await request.slots())) {
                        {
                await simulation.addSlots$dtps_SimMachine((await RunObjects.slot(type, (await RunObjects.config(request, seed, SlotType["_$wrappers"][type].processName())))));
            }
        }
        return simulation;
    }

    /*private*/ static async config(request: RunRequest, seed: number, processName: string): Promise<SimConfig> {
        return <any>(RunObjects.required<any>((await (await DtpsManager.simConfigBuilder()).speedModifier(request.simulationSpeed()).errorChance(request.errorChance()).nonRecoverableErrorChance(request.nonRecoverableChance()).maxRetriesPerPackage(request.maxRetriesPerPackage()).errorRecoveryTimeMs(request.errorRecoveryTimeMs()).randomSeed(seed).redPackagesCount(request.redPackagesCount()).bluePackagesCount(request.bluePackagesCount()).packageOrder(/* Enum.valueOf */<any>PackageOrder[request.packageOrder()]).verboseLog(request.verboseLog()).processName(processName).build()), "configuration"));
    }

    /**
     * The slot with the initial values of SRS Table 5.1.
     * @param {SlotType} type
     * @param {SimConfig} config
     * @return {SimMachine}
     * @private
     */
    /*private*/ static async slot(type: SlotType, config: SimConfig): Promise<SimMachine> {
        const name: string = SlotType["_$wrappers"][type].machineName();
        let slot: any;
        if (type === SlotType.SORTING_LINE){
            slot = await (await DtpsManager.simSortingLineBuilder()).name(name).currentState(SlotState.INIT).running(false).actionLog("").config(config).build();
        } else if (type === SlotType.VACUUM_GRIPPER_1 || type === SlotType.VACUUM_GRIPPER_2){
            slot = await (await DtpsManager.simVacuumGripperBuilder()).name(name).currentState(SlotState.INIT).running(false).actionLog("").config(config).itemGrabbed(false).build();
        } else if (type === SlotType.CONVEYOR_BELT){
            slot = await (await DtpsManager.simConveyorBeltBuilder()).name(name).currentState(SlotState.INIT).running(false).actionLog("").config(config).build();
        } else if (type === SlotType.MULTI_PROCESSING){
            slot = await (await DtpsManager.simMultiProcessingBuilder()).name(name).currentState(SlotState.INIT).running(false).actionLog("").config(config).ovenLight(false).itemInOven(false).sawRunning(false).turntablePosition(TurntablePosition.VACUUM).build();
        } else {
            slot = await (await DtpsManager.simHighBayBuilder()).name(name).currentState(SlotState.INIT).running(false).actionLog("").config(config).itemOnCantilever(false).cranePosition(CranePosition.HOME).storedItems(0).build();
        }
        return <any>(RunObjects.required<any>(slot, name + " slot"));
    }

    static async writeState(slot: SimMachine, state: ProcessState, running: boolean) {
        const value: SlotState = /* Enum.valueOf */<any>SlotState[/* Enum.name */ProcessState[state]];
        if (slot.getCurrentState() !== value){
            await slot.setCurrentState$dtps_SlotState(value);
        }
        if (slot.isRunning() !== running){
            await slot.setRunning$java_lang_Boolean(running);
        }
    }

    static async writeLog(slot: SimMachine, text: string) {
        if (!(slot.getActionLog() === text)){
            await slot.setActionLog$java_lang_String(text);
        }
    }

    static async writeInternals(slot: SimMachine, internals: SlotInternals) {
        if (slot != null && slot instanceof <any>SimVacuumGripper){
            if (gripper.isItemGrabbed() !== internals.itemGrabbed()){
                await gripper.setItemGrabbed$java_lang_Boolean(internals.itemGrabbed());
            }
        } else if (slot != null && slot instanceof <any>SimMultiProcessing){
            if (processing.isOvenLight() !== internals.ovenLight()){
                await processing.setOvenLight$java_lang_Boolean(internals.ovenLight());
            }
            if (processing.isItemInOven() !== internals.itemInOven()){
                await processing.setItemInOven$java_lang_Boolean(internals.itemInOven());
            }
            if (processing.isSawRunning() !== internals.sawRunning()){
                await processing.setSawRunning$java_lang_Boolean(internals.sawRunning());
            }
            const turntable: TurntablePosition = /* Enum.valueOf */<any>TurntablePosition[/* Enum.name */SlotInternals.Turntable[internals.turntablePosition()]];
            if (processing.getTurntablePosition() !== turntable){
                await processing.setTurntablePosition$dtps_TurntablePosition(turntable);
            }
        } else if (slot != null && slot instanceof <any>SimHighBay){
            if (highBay.isItemOnCantilever() !== internals.itemOnCantilever()){
                await highBay.setItemOnCantilever$java_lang_Boolean(internals.itemOnCantilever());
            }
            const crane: CranePosition = /* Enum.valueOf */<any>CranePosition[/* Enum.name */SlotInternals.Crane[internals.cranePosition()]];
            if (highBay.getCranePosition() !== crane){
                await highBay.setCranePosition$dtps_CranePosition(crane);
            }
            if (highBay.getStoredItems() !== internals.storedItems()){
                await highBay.setStoredItems$java_lang_Integer(internals.storedItems());
            }
        }
    }

    static async createResult(machineName: string, values: SlotResult): Promise<SimMachineResult> {
        const result: SimMachineResult = <any>(RunObjects.required<any>((await (await DtpsManager.simMachineResultBuilder()).simMachineResultId("").machineName(machineName).processedPackagesCount(values.processedPackagesCount()).errorCount(values.errorCount()).downtimeMs(values.downtimeMs()).simulatedDurationMs(values.simulatedDurationMs()).realDurationMs(values.realDurationMs()).duration(values.durationSec()).consumption(values.consumption()).throughput(values.throughput()).build()), "result"));
        await result.setSimMachineResultId$java_lang_String(/* valueOf */String(result.getGemId()).toString());
        return result;
    }

    static async writeResult(result: SimMachineResult, values: SlotResult) {
        if (result.getProcessedPackagesCount() !== values.processedPackagesCount()){
            await result.setProcessedPackagesCount$java_lang_Integer(values.processedPackagesCount());
        }
        if (result.getErrorCount() !== values.errorCount()){
            await result.setErrorCount$java_lang_Integer(values.errorCount());
        }
        if (result.getDowntimeMs() !== values.downtimeMs()){
            await result.setDowntimeMs$java_lang_Long(values.downtimeMs());
        }
        if (result.getSimulatedDurationMs() !== values.simulatedDurationMs()){
            await result.setSimulatedDurationMs$java_lang_Long(values.simulatedDurationMs());
        }
        if (result.getRealDurationMs() !== values.realDurationMs()){
            await result.setRealDurationMs$java_lang_Long(values.realDurationMs());
        }
        if (result.getDuration() !== values.durationSec()){
            await result.setDuration$java_lang_Long(values.durationSec());
        }
        if (result.getConsumption() !== values.consumption()){
            await result.setConsumption$java_lang_Long(values.consumption());
        }
        if (result.getThroughput() !== values.throughput()){
            await result.setThroughput$java_lang_Double(values.throughput());
        }
    }

    /*private*/ static required<T>(built: any, what: string): T {
        return /* orElseThrow */((v, getError) => { if (v == null) throw getError(); return v; })(built,() => Object.defineProperty(new Error("The " + what + " could not be created"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.IllegalStateException','java.lang.Object','java.lang.RuntimeException','java.lang.Exception'] }));
    }
}
RunObjects["__class"] = "dtps.runs.RunObjects";




import { RunRequest } from 'dtps/runs/RunRequest';


import { SlotType } from 'dtps/simulation/SlotType';


import { SlotResult } from 'dtps/simulation/SlotResult';


import { SlotInternals } from 'dtps/simulation/SlotInternals';


import { ProcessState } from 'dtps/simulation/ProcessState';


import { TurntablePosition } from 'dtps/TurntablePosition';


import { SlotState } from 'dtps/SlotState';


import { SimulationState } from 'dtps/SimulationState';


import { Simulation } from 'dtps/Simulation';


import { SimVacuumGripper } from 'dtps/SimVacuumGripper';


import { SimMultiProcessing } from 'dtps/SimMultiProcessing';


import { SimMachineResult } from 'dtps/SimMachineResult';


import { SimMachine } from 'dtps/SimMachine';


import { SimHighBay } from 'dtps/SimHighBay';


import { SimConfig } from 'dtps/SimConfig';


import { PackageOrder } from 'dtps/PackageOrder';


import { DtpsManager } from 'dtps/DtpsManager';


import { CranePosition } from 'dtps/CranePosition';

