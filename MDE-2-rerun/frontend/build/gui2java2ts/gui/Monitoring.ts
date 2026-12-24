/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { ActivitySample } from 'ftdt/ActivitySample';
import { ConveyorBeltTwin } from 'ftdt/ConveyorBeltTwin';
import { HighBayTwin } from 'ftdt/HighBayTwin';
import { MachineData } from 'ftdt/MachineData';
import { MachineState } from 'ftdt/MachineState';
import { MultiProcessingTwin } from 'ftdt/MultiProcessingTwin';
import { SimPackage } from 'ftdt/SimPackage';
import { SimulatedTwin } from 'ftdt/SimulatedTwin';
import { SimulationService } from 'ftdt/SimulationService';
import { SortingLineTwin } from 'ftdt/SortingLineTwin';
import { VacuumGripperTwin } from 'ftdt/VacuumGripperTwin';
import { TimeSeriesBuilder } from '@umlp/charts';
import { TimeSeriesData } from '@umlp/charts';
import { TimeSeriesDataBuilder } from '@umlp/charts';
import { TimeSeriesDataPointBuilder } from '@umlp/charts';
import { Component } from '@angular/core';
import { MonitoringTOP } from './MonitoringTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { MonitoringComponent, config } from 'gui/MonitoringComponent';
import { OnDestroy } from '@angular/core';
import { GemListUtil } from '@umlp/commonj2ts';
import { GemIdentifiable } from '@umlp/commonj2ts';
import { Colour } from 'ftdt/Colour';
import { Branch } from 'ftdt/Branch';
import { GripperPosition } from 'ftdt/GripperPosition';

@Component({
    standalone: true,
    imports: [...config.imports],
    selector: config.selector,
    templateUrl: config.templateUrl,
    styles: config.styles,
    styleUrls: [...config.styleUrls]
})
export class Monitoring extends MonitoringComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.Monitoring" + this.uniqueIdentifier);
    }

    /**
     * Machine names in the process order of SRS Table 1.2.
     */
    static PROCESS_ORDER: string[]; public static PROCESS_ORDER_$LI$(): string[] { if (Monitoring.PROCESS_ORDER == null) { Monitoring.PROCESS_ORDER = ["SortingLine01", "VacuumGripper02", "ConveyorBelt01", "VacuumGripper01", "MultiProcessing01", "HighBay01"]; }  return Monitoring.PROCESS_ORDER; }

    /**
     * How many activity samples a chart shows.
     */
    static CHART_SAMPLES: number = 60;

    /*private*/ chartData: Map<string, TimeSeriesData>;

    /*private*/ chartKeys: Map<string, string>;

    /**
     * A fresh list of the live twins in process order.
     * @param {SortingLineTwin[]} sortingLines
     * @param {VacuumGripperTwin[]} vacuumGrippers
     * @param {ConveyorBeltTwin[]} conveyorBelts
     * @param {MultiProcessingTwin[]} multiProcessings
     * @param {HighBayTwin[]} highBays
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {MachineData[]}
     */
    public async getLiveTwins(sortingLines: Array<SortingLineTwin>, vacuumGrippers: Array<VacuumGripperTwin>, conveyorBelts: Array<ConveyorBeltTwin>, multiProcessings: Array<MultiProcessingTwin>, highBays: Array<HighBayTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MachineData>> {
        const all: Array<MachineData> = <any>([]);
        if (sortingLines != null){
            for (let twin of sortingLines) {
                __regObsToDomainObj(twin);
                {
                    /* add */(all.push(twin)>0);
                }
            }
        }
        if (vacuumGrippers != null){
            for (let twin of vacuumGrippers) {
                __regObsToDomainObj(twin);
                {
                    /* add */(all.push(twin)>0);
                }
            }
        }
        if (conveyorBelts != null){
            for (let twin of conveyorBelts) {
                __regObsToDomainObj(twin);
                {
                    /* add */(all.push(twin)>0);
                }
            }
        }
        if (multiProcessings != null){
            for (let twin of multiProcessings) {
                __regObsToDomainObj(twin);
                {
                    /* add */(all.push(twin)>0);
                }
            }
        }
        if (highBays != null){
            for (let twin of highBays) {
                __regObsToDomainObj(twin);
                {
                    /* add */(all.push(twin)>0);
                }
            }
        }
        const ordered: Array<MachineData> = <any>([]);
        for(let index = 0; index < Monitoring.PROCESS_ORDER_$LI$().length; index++) {
            let machineName = Monitoring.PROCESS_ORDER_$LI$()[index];
            {
                for (let twin of all) {
                    __regObsToDomainObj(twin);
                    {
                        if (machineName === twin.getMachineName()){
                            /* add */(ordered.push(twin)>0);
                        }
                    }
                }
            }
        }
        return ordered;
    }

    /**
     * 
     * @param {SortingLineTwin[]} sortingLines
     * @param {SimulatedTwin[]} simulatedTwins
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {MachineState}
     */
    public async getSortingLine01State(sortingLines: Array<SortingLineTwin>, simulatedTwins: Array<SimulatedTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return await this.findState("SortingLine01", (await GemListUtil.toArraySync((await this.getLiveTwins(sortingLines, null, null, null, null, __regObsToDomainObj, __regObsToStateVar)))), simulatedTwins, __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * 
     * @param {VacuumGripperTwin[]} vacuumGrippers
     * @param {SimulatedTwin[]} simulatedTwins
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {MachineState}
     */
    public async getVacuumGripper02State(vacuumGrippers: Array<VacuumGripperTwin>, simulatedTwins: Array<SimulatedTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return await this.findState("VacuumGripper02", (await GemListUtil.toArraySync((await this.getLiveTwins(null, vacuumGrippers, null, null, null, __regObsToDomainObj, __regObsToStateVar)))), simulatedTwins, __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * 
     * @param {ConveyorBeltTwin[]} conveyorBelts
     * @param {SimulatedTwin[]} simulatedTwins
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {MachineState}
     */
    public async getConveyorBelt01State(conveyorBelts: Array<ConveyorBeltTwin>, simulatedTwins: Array<SimulatedTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return await this.findState("ConveyorBelt01", (await GemListUtil.toArraySync((await this.getLiveTwins(null, null, conveyorBelts, null, null, __regObsToDomainObj, __regObsToStateVar)))), simulatedTwins, __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * 
     * @param {VacuumGripperTwin[]} vacuumGrippers
     * @param {SimulatedTwin[]} simulatedTwins
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {MachineState}
     */
    public async getVacuumGripper01State(vacuumGrippers: Array<VacuumGripperTwin>, simulatedTwins: Array<SimulatedTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return await this.findState("VacuumGripper01", (await GemListUtil.toArraySync((await this.getLiveTwins(null, vacuumGrippers, null, null, null, __regObsToDomainObj, __regObsToStateVar)))), simulatedTwins, __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * 
     * @param {MultiProcessingTwin[]} multiProcessings
     * @param {SimulatedTwin[]} simulatedTwins
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {MachineState}
     */
    public async getMultiProcessing01State(multiProcessings: Array<MultiProcessingTwin>, simulatedTwins: Array<SimulatedTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return await this.findState("MultiProcessing01", (await GemListUtil.toArraySync((await this.getLiveTwins(null, null, null, multiProcessings, null, __regObsToDomainObj, __regObsToStateVar)))), simulatedTwins, __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * 
     * @param {HighBayTwin[]} highBays
     * @param {SimulatedTwin[]} simulatedTwins
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {MachineState}
     */
    public async getHighBay01State(highBays: Array<HighBayTwin>, simulatedTwins: Array<SimulatedTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return await this.findState("HighBay01", (await GemListUtil.toArraySync((await this.getLiveTwins(null, null, null, null, highBays, __regObsToDomainObj, __regObsToStateVar)))), simulatedTwins, __regObsToDomainObj, __regObsToStateVar);
    }

    public async findState(machineName: string, twins: Array<MachineData>, simulatedTwins: Array<SimulatedTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        const simulated: SimulatedTwin = __regObsToDomainObj(await this.shownSimulation(machineName, simulatedTwins, __regObsToDomainObj, __regObsToStateVar));
        if (simulated != null){
            return this.simulatedStateOf(simulated, __regObsToDomainObj, __regObsToStateVar);
        }
        for (let twin of twins) {
            __regObsToDomainObj(twin);
            {
                if (machineName === twin.getMachineName()){
                    return this.stateOf(twin, __regObsToDomainObj, __regObsToStateVar);
                }
            }
        }
        return MachineState.IDLE;
    }

    public stateOf(twin: MachineData, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        __regObsToDomainObj(twin);
        return twin.getState();
    }

    /**
     * "Live", or the run whose simulated twins are shown (MON-5).
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async getSourceText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return this.sourceOf(__regObsToDomainObj((await SimulationServiceAccess.service())), __regObsToDomainObj, __regObsToStateVar);
    }

    public sourceOf(service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(service);
        return service.isRunActive() ? "Simulation \u2014 run " + service.getActiveRunId() : "Live";
    }

    public async shownSimulation(machineName: string, simulatedTwins: Array<SimulatedTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<SimulatedTwin> {
        if (simulatedTwins == null || !this.isRunActive(__regObsToDomainObj((await SimulationServiceAccess.service())), __regObsToDomainObj, __regObsToStateVar)){
            return null;
        }
        for (let candidate of simulatedTwins) {
            __regObsToDomainObj(candidate);
            {
                if (this.isSimulationOf(candidate, machineName, __regObsToDomainObj, __regObsToStateVar)){
                    return candidate;
                }
            }
        }
        return null;
    }

    public isSimulationOf(candidate: SimulatedTwin, machineName: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(candidate);
        return machineName === candidate.getMachineName();
    }

    public simulatedStateOf(simulated: SimulatedTwin, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        __regObsToDomainObj(simulated);
        return simulated.getState();
    }

    public stateNameOf(simulated: SimulatedTwin, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(simulated);
        return simulated.getStateName();
    }

    /**
     * The values of a simulated twin in the details (MON-3).
     * @param {SimulatedTwin} simulated
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     */
    public async simulationDetailsOf(simulated: SimulatedTwin, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        __regObsToDomainObj(simulated);
        const lines: Array<string> = <any>([]);
        /* add */(lines.push("state: " + /* Enum.name */MachineState[simulated.getState()])>0);
        /* add */(lines.push("stateName: " + simulated.getStateName())>0);
        /* add */(lines.push("overload: " + simulated.getOverloadPercent() + " % of HEAT_THRESHOLD")>0);
        /* add */(lines.push("overheatingCounter: " + simulated.getOverheatingCounter())>0);
        return lines;
    }

    /**
     * The packages to draw in the schematic: those in the line while a run is active (MON-2).
     * @param {SimPackage[]} simPackages
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {SimPackage[]}
     */
    public async getLinePackages(simPackages: Array<SimPackage>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        const line: Array<SimPackage> = <any>([]);
        if (!this.isRunActive(__regObsToDomainObj((await SimulationServiceAccess.service())), __regObsToDomainObj, __regObsToStateVar)){
            return line;
        }
        for (let candidate of ((await GemListUtil.toArraySync(await Packages.newestFirst(simPackages))))) {
            __regObsToDomainObj(candidate);
            {
                if (this.isInLine(candidate, __regObsToDomainObj, __regObsToStateVar)){
                    /* add */line.splice(0, 0, candidate);
                }
            }
        }
        return line;
    }

    public isRunActive(service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(service);
        return service.isRunActive();
    }

    public isInLine(candidate: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(candidate);
        return !candidate.isCompleted();
    }

    /**
     * 
     * @param {string} machineName
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public openDetails(machineName: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (unused) => {
            this.setSelectedMachine(machineName);
            this.setDetailsOpen(true);
        };
    }

    /**
     * 
     * @param {MachineData} twin
     * @param {SimulatedTwin[]} simulatedTwins
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async getStateText(twin: MachineData, simulatedTwins: Array<SimulatedTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(twin);
        const simulated: SimulatedTwin = __regObsToDomainObj(await this.shownSimulation(twin.getMachineName(), simulatedTwins, __regObsToDomainObj, __regObsToStateVar));
        return simulated != null ? /* Enum.name */MachineState[this.simulatedStateOf(simulated, __regObsToDomainObj, __regObsToStateVar)] : /* Enum.name */MachineState[this.stateOf(twin, __regObsToDomainObj, __regObsToStateVar)];
    }

    /**
     * The most telling values of a machine in one line; during a run the name of its simulated state.
     * @param {MachineData} twin
     * @param {SimulatedTwin[]} simulatedTwins
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async getSummary(twin: MachineData, simulatedTwins: Array<SimulatedTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(twin);
        const simulated: SimulatedTwin = __regObsToDomainObj(await this.shownSimulation(twin.getMachineName(), simulatedTwins, __regObsToDomainObj, __regObsToStateVar));
        return simulated != null ? this.stateNameOf(simulated, __regObsToDomainObj, __regObsToStateVar) : await this.liveSummaryOf(twin, __regObsToDomainObj, __regObsToStateVar);
    }

    public async liveSummaryOf(twin: MachineData, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(twin);
        if (twin != null && twin instanceof <any>SortingLineTwin){
            const sorting: SortingLineTwin = <SortingLineTwin>twin;
            return "conveyor " + this.onOff(sorting.isConveyorRunning(), __regObsToDomainObj, __regObsToStateVar) + " \u00b7 colour " + /* Enum.name */Colour[sorting.getColorPresent()] + " \u00b7 branch " + /* Enum.name */Branch[sorting.getEjectedToBranch()];
        }
        if (twin != null && twin instanceof <any>VacuumGripperTwin){
            const gripper: VacuumGripperTwin = <VacuumGripperTwin>twin;
            return "rotation " + this.oneDecimal(gripper.getRotation(), __regObsToDomainObj, __regObsToStateVar) + "\u00b0 \u00b7 height " + gripper.getHeight() + " mm \u00b7 forward " + gripper.getForward() + " mm";
        }
        if (twin != null && twin instanceof <any>ConveyorBeltTwin){
            const belt: ConveyorBeltTwin = <ConveyorBeltTwin>twin;
            return "forward " + this.onOff(belt.isForward(), __regObsToDomainObj, __regObsToStateVar) + " \u00b7 conveyor " + this.onOff(belt.isConveyorRunning(), __regObsToDomainObj, __regObsToStateVar);
        }
        if (twin != null && twin instanceof <any>MultiProcessingTwin){
            const processing: MultiProcessingTwin = <MultiProcessingTwin>twin;
            const active: Array<string> = <any>([]);
            await this.addIf(active, processing.isTurntablePosVacuum(), "turntable at vacuum");
            await this.addIf(active, processing.isTurntablePosBelt(), "turntable at belt");
            await this.addIf(active, processing.isTurntablePosSaw(), "turntable at saw");
            await this.addIf(active, processing.isSensOven(), "oven sensor");
            await this.addIf(active, processing.isOvenLight(), "oven light");
            await this.addIf(active, processing.isCompressorOn(), "compressor");
            return "gripper " + /* Enum.name */GripperPosition[processing.getGripperPosition()] + " \u00b7 " + await this.listed(active, __regObsToDomainObj, __regObsToStateVar);
        }
        if (twin != null && twin instanceof <any>HighBayTwin){
            const highBay: HighBayTwin = <HighBayTwin>twin;
            const active: Array<string> = <any>([]);
            await this.addIf(active, highBay.isCantileverForward(), "cantilever forward");
            await this.addIf(active, highBay.isCantileverBackward(), "cantilever backward");
            await this.addIf(active, highBay.isCantileverUp(), "cantilever up");
            await this.addIf(active, highBay.isCantileverDown(), "cantilever down");
            await this.addIf(active, highBay.isConveyorForward(), "conveyor forward");
            await this.addIf(active, highBay.isConveyorBackward(), "conveyor backward");
            return "horizontal " + highBay.getHorizontal() + " \u00b7 height " + highBay.getHeight() + " \u00b7 " + await this.listed(active, __regObsToDomainObj, __regObsToStateVar);
        }
        return "";
    }

    /**
     * The state, timestamp and every attribute of SRS Table 3.1 of the selected machine; during a run
     * under the heading "live", followed by the values of its simulated twin under "simulation".
     * @param {string} machineName
     * @param {SortingLineTwin[]} sortingLines
     * @param {VacuumGripperTwin[]} vacuumGrippers
     * @param {ConveyorBeltTwin[]} conveyorBelts
     * @param {MultiProcessingTwin[]} multiProcessings
     * @param {HighBayTwin[]} highBays
     * @param {SimulatedTwin[]} simulatedTwins
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     */
    public async getDetailLines(machineName: string, sortingLines: Array<SortingLineTwin>, vacuumGrippers: Array<VacuumGripperTwin>, conveyorBelts: Array<ConveyorBeltTwin>, multiProcessings: Array<MultiProcessingTwin>, highBays: Array<HighBayTwin>, simulatedTwins: Array<SimulatedTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        let lines: Array<string> = <any>([]);
        for (let twin of ((await GemListUtil.toArraySync(await this.getLiveTwins(sortingLines, vacuumGrippers, conveyorBelts, multiProcessings, highBays, __regObsToDomainObj, __regObsToStateVar))))) {
            __regObsToDomainObj(twin);
            {
                if (twin.getMachineName() === machineName){
                    lines = (await GemListUtil.toArraySync(await this.detailsOf(twin, __regObsToDomainObj, __regObsToStateVar)));
                }
            }
        }
        const simulated: SimulatedTwin = __regObsToDomainObj(await this.shownSimulation(machineName, simulatedTwins, __regObsToDomainObj, __regObsToStateVar));
        if (simulated != null){
            /* add */lines.splice(0, 0, "live");
            /* add */(lines.push("simulation")>0);
            {
                let array = (await GemListUtil.toArraySync(await this.simulationDetailsOf(simulated, __regObsToDomainObj, __regObsToStateVar)));
                for(let index = 0; index < array.length; index++) {
                    let line = array[index];
                    {
                        /* add */(lines.push(line)>0);
                    }
                }
            }
        }
        return lines;
    }

    public async detailsOf(twin: MachineData, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        __regObsToDomainObj(twin);
        const lines: Array<string> = <any>([]);
        /* add */(lines.push("state: " + /* Enum.name */MachineState[twin.getState()])>0);
        /* add */(lines.push("timestamp: " + this.getTimestampText(twin, __regObsToDomainObj, __regObsToStateVar))>0);
        if (twin != null && twin instanceof <any>SortingLineTwin){
            const sorting: SortingLineTwin = <SortingLineTwin>twin;
            /* add */(lines.push("conveyorRunning: " + sorting.isConveyorRunning())>0);
            /* add */(lines.push("colorPresent: " + /* Enum.name */Colour[sorting.getColorPresent()])>0);
            /* add */(lines.push("ejectedToBranch: " + /* Enum.name */Branch[sorting.getEjectedToBranch()])>0);
        } else if (twin != null && twin instanceof <any>VacuumGripperTwin){
            const gripper: VacuumGripperTwin = <VacuumGripperTwin>twin;
            /* add */(lines.push("rotation: " + this.oneDecimal(gripper.getRotation(), __regObsToDomainObj, __regObsToStateVar) + "\u00b0")>0);
            /* add */(lines.push("height: " + gripper.getHeight() + " mm")>0);
            /* add */(lines.push("forward: " + gripper.getForward() + " mm")>0);
        } else if (twin != null && twin instanceof <any>ConveyorBeltTwin){
            const belt: ConveyorBeltTwin = <ConveyorBeltTwin>twin;
            /* add */(lines.push("forward: " + belt.isForward())>0);
            /* add */(lines.push("conveyorRunning: " + belt.isConveyorRunning())>0);
        } else if (twin != null && twin instanceof <any>MultiProcessingTwin){
            const processing: MultiProcessingTwin = <MultiProcessingTwin>twin;
            /* add */(lines.push("gripperPosition: " + /* Enum.name */GripperPosition[processing.getGripperPosition()])>0);
            /* add */(lines.push("turntablePosVacuum: " + processing.isTurntablePosVacuum())>0);
            /* add */(lines.push("turntablePosBelt: " + processing.isTurntablePosBelt())>0);
            /* add */(lines.push("turntablePosSaw: " + processing.isTurntablePosSaw())>0);
            /* add */(lines.push("sensOven: " + processing.isSensOven())>0);
            /* add */(lines.push("ovenLight: " + processing.isOvenLight())>0);
            /* add */(lines.push("compressorOn: " + processing.isCompressorOn())>0);
        } else if (twin != null && twin instanceof <any>HighBayTwin){
            const highBay: HighBayTwin = <HighBayTwin>twin;
            /* add */(lines.push("cantileverForward: " + highBay.isCantileverForward())>0);
            /* add */(lines.push("cantileverBackward: " + highBay.isCantileverBackward())>0);
            /* add */(lines.push("cantileverUp: " + highBay.isCantileverUp())>0);
            /* add */(lines.push("cantileverDown: " + highBay.isCantileverDown())>0);
            /* add */(lines.push("conveyorForward: " + highBay.isConveyorForward())>0);
            /* add */(lines.push("conveyorBackward: " + highBay.isConveyorBackward())>0);
            /* add */(lines.push("horizontal: " + highBay.getHorizontal())>0);
            /* add */(lines.push("height: " + highBay.getHeight())>0);
        }
        return lines;
    }

    /**
     * The newest samples of a machine as a series of 1 (running) and 0.
     * @param {string} machineName
     * @param {ActivitySample[]} samples
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {TimeSeriesData}
     */
    public async computeActivityData(machineName: string, samples: Array<ActivitySample>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<TimeSeriesData> {
        const recent: Array<ActivitySample> = (await GemListUtil.toArraySync(await this.recentSamples(machineName, samples, __regObsToDomainObj, __regObsToStateVar)));
        let key: string = "none";
        if (!/* isEmpty */(recent.length == 0)){
            key = /* size */(<number>recent.length) + ":" + __regObsToDomainObj(/* get */recent[0]).getGemId() + ":" + __regObsToDomainObj(/* get */recent[/* size */(<number>recent.length) - 1]).getGemId();
        }
        if (key === /* get */this.chartKeys.get(machineName)){
            return /* get */this.chartData.get(machineName);
        }
        const series: TimeSeriesBuilder = new TimeSeriesBuilder().identifier(1).name("RUNNING").color(((v) => { if (v == null) throw new Error('NullPointerException'); return v; })("#2e8b57"));
        for (let sample of recent) {
            __regObsToDomainObj(sample);
            {
                series.addDatapoints(new TimeSeriesDataPointBuilder().timestamp(sample.getTimestamp()).value(sample.isRunning() ? 1.0 : 0.0));
            }
        }
        const data: TimeSeriesDataBuilder = new TimeSeriesDataBuilder();
        data.addSeries(series);
        /* put */this.chartKeys.set(machineName, key);
        /* put */this.chartData.set(machineName, data);
        return data;
    }

    /**
     * The newest samples of a machine, oldest first: simulated ones during a run, else live ones.
     * @param {string} machineName
     * @param {ActivitySample[]} samples
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {ActivitySample[]}
     * @private
     */
    /*private*/ async recentSamples(machineName: string, samples: Array<ActivitySample>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<ActivitySample>> {
        const own: Array<ActivitySample> = <any>([]);
        const simulated: boolean = this.isRunActive(__regObsToDomainObj((await SimulationServiceAccess.service())), __regObsToDomainObj, __regObsToStateVar);
        if (samples != null){
            for (let sample of samples) {
                __regObsToDomainObj(sample);
                {
                    if ((machineName === sample.getMachineName()) && sample.getTimestamp() != null && this.isSimulated(sample, __regObsToDomainObj, __regObsToStateVar) === simulated){
                        let position: number = /* size */(<number>own.length);
                        while((position > 0 && __regObsToDomainObj(/* get */own[position - 1]).getGemId() > sample.getGemId())) {{
                            position--;
                        }};
                        /* add */own.splice(position, 0, sample);
                    }
                }
            }
        }
        const recent: Array<ActivitySample> = <any>([]);
        for(let i: number = Math.max(0, /* size */(<number>own.length) - Monitoring.CHART_SAMPLES); i < /* size */(<number>own.length); i++) {{
            /* add */(recent.push(__regObsToDomainObj(/* get */own[i]))>0);
        };}
        return recent;
    }

    public isSimulated(sample: ActivitySample, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(sample);
        return sample.isSimulated();
    }

    /**
     * The timestamp as yyyy-MM-dd HH:mm:ss.
     * @param {MachineData} twin
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getTimestampText(twin: MachineData, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(twin);
        const time: Date = twin.getTimestamp();
        if (time == null){
            return "";
        }
        return this.formatDateTime(time, __regObsToDomainObj, __regObsToStateVar);
    }

    /*private*/ formatDateTime(time: Date, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        const date = new Date(<any>time); const two = (value: number) => (value < 10 ? '0' : '') + value; return date.getFullYear() + '-' + two(date.getMonth() + 1) + '-' + two(date.getDate()) + ' ' + two(date.getHours()) + ':' + two(date.getMinutes()) + ':' + two(date.getSeconds());
    }

    /*private*/ twoDigits(value: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return value < 10 ? "0" + value : "" + value;
    }

    /**
     * A non-negative number with one decimal, the same in Java and in the browser.
     * @param {number} value
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     * @private
     */
    /*private*/ oneDecimal(value: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        const tenths: number = (<number>Math.round(value * 10)|0);
        const whole: number = (tenths / 10|0);
        return whole + "." + (tenths - whole * 10);
    }

    /*private*/ onOff(value: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return value ? "on" : "off";
    }

    /*private*/ async addIf(list: Array<string>, condition: boolean, text: string) {
        if (condition){
            /* add */(list.push(text)>0);
        }
    }

    /*private*/ async listed(active: Array<string>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (/* isEmpty */(active.length == 0)){
            return "nothing active";
        }
        let text: string = /* get */active[0];
        for(let i: number = 1; i < /* size */(<number>active.length); i++) {{
            text = text + ", " + /* get */active[i];
        };}
        return text;
    }

    constructor() {
        super();
        this.chartData = <any>(new Map());
        this.chartKeys = <any>(new Map());
    }
}
Monitoring["__class"] = "gui.Monitoring";
Monitoring["__interfaces"] = ["ftdt.FtdtObserver"];





import { Packages } from './Packages';


import { SimulationServiceAccess } from './SimulationServiceAccess';

