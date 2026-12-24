/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { ActivitySample } from 'ftdt/ActivitySample';
import { Branch } from 'ftdt/Branch';
import { Colour } from 'ftdt/Colour';
import { ConveyorBeltTwin } from 'ftdt/ConveyorBeltTwin';
import { GripperPosition } from 'ftdt/GripperPosition';
import { HighBayTwin } from 'ftdt/HighBayTwin';
import { MachineState } from 'ftdt/MachineState';
import { MultiProcessingTwin } from 'ftdt/MultiProcessingTwin';
import { SimPackage } from 'ftdt/SimPackage';
import { SimulatedSample } from 'ftdt/SimulatedSample';
import { SimulatedTwin } from 'ftdt/SimulatedTwin';
import { SimulationService } from 'ftdt/SimulationService';
import { SortingLineTwin } from 'ftdt/SortingLineTwin';
import { VacuumGripperTwin } from 'ftdt/VacuumGripperTwin';
import { TimeSeriesData } from '@umlp/charts';
import { TimeSeriesBuilder } from '@umlp/charts';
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

@Component({
    standalone: true,
    imports: [...config.imports],
    selector: config.selector,
    templateUrl: config.templateUrl,
    styles: config.styles,
    styleUrls: [...config.styleUrls]
})
/**
 * Monitoring page: one card per machine in process order with state, summary and recent
 * activity, and a details dialog. All lists are rebuilt on every call and never mutated in
 * place. Numbers and enum names are formatted by hand because transpiled enums and doubles do
 * not print like their Java counterparts.
 * @class
 * @extends MonitoringTOP
 */
export class Monitoring extends MonitoringComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.Monitoring" + this.uniqueIdentifier);
    }

    /**
     * Machine names in process order (SRS Table 1.2).
     */
    static PROCESS_ORDER: string[]; public static PROCESS_ORDER_$LI$(): string[] { if (Monitoring.PROCESS_ORDER == null) { Monitoring.PROCESS_ORDER = ["SortingLine01", "VacuumGripper02", "ConveyorBelt01", "VacuumGripper01", "MultiProcessing01", "HighBay01"]; }  return Monitoring.PROCESS_ORDER; }

    static NO_DATA: string = "no data";

    /**
     * Number of activity samples drawn per card.
     */
    static CHART_POINTS: number = 60;

    /**
     * Chart data per machine and the fingerprint it was built from (see getChartData).
     */
    /*private*/ chartCache: Map<string, TimeSeriesData>;

    /*private*/ chartKeys: Map<string, string>;

    /*private*/ chartBuiltAt: Map<string, number>;

    /**
     * Minimum time between two rebuilds of one chart, in ms (see getChartData).
     */
    /*private*/ chartRefreshMillis: number;

    /**
     * The packages the schematic draws: all packages of the run while a run is active, an empty
     * fresh list otherwise (SRS MON-2).
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {SimPackage[]}
     */
    public async getSchematicPackages(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        const shown: Array<SimPackage> = <any>([]);
        const service: SimulationService = __regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService"));
        const active: boolean = service == null ? null : service.isRunActive();
        if (active != null && active && (await GemListUtil.toArraySync(__regObsToStateVar(await this.getSimPackages(__regObsToDomainObj, __regObsToStateVar), "_simPackages"))) != null){
            for (let p of ((await GemListUtil.toArraySync(__regObsToStateVar(await this.getSimPackages(__regObsToDomainObj, __regObsToStateVar), "_simPackages"))))) {
                __regObsToDomainObj(p);
                {
                    /* add */(shown.push(p)>0);
                }
            }
        }
        return shown;
    }

    /**
     * Whether a run is active; the page then shows the simulated twins instead of the live ones.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isSimulationActive(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        const service: SimulationService = __regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService"));
        const active: boolean = service == null ? null : service.isRunActive();
        return active != null && active;
    }

    /**
     * "Source: Live" or "Source: Simulation — run 12".
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getSourceLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (!this.isSimulationActive(__regObsToDomainObj, __regObsToStateVar)){
            return "Source: Live";
        }
        const id: number = __regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService")).getActiveRunId();
        return "Source: Simulation \u2014 run " + (id == null ? 0 : id);
    }

    /**
     * The simulated twin of a machine while a run is active, otherwise null.
     * @param {string} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {SimulatedTwin}
     * @private
     */
    /*private*/ async simulatedTwin(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<SimulatedTwin> {
        if (!this.isSimulationActive(__regObsToDomainObj, __regObsToStateVar) || (await GemListUtil.toArraySync(__regObsToStateVar(await this.getSimulatedTwins(__regObsToDomainObj, __regObsToStateVar), "_simulatedTwins"))) == null){
            return null;
        }
        for (let t of ((await GemListUtil.toArraySync(__regObsToStateVar(await this.getSimulatedTwins(__regObsToDomainObj, __regObsToStateVar), "_simulatedTwins"))))) {
            __regObsToDomainObj(t);
            {
                if (machine === t.getMachineName()){
                    return t;
                }
            }
        }
        return null;
    }

    public async getMachineNames(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        const names: Array<string> = <any>([]);
        for(let i: number = 0; i < Monitoring.PROCESS_ORDER_$LI$().length; i++) {{
            /* add */(names.push(Monitoring.PROCESS_ORDER_$LI$()[i])>0);
        };}
        return names;
    }

    /**
     * The state of a machine's live twin; IDLE if the twin is not (yet) there.
     * @param {string} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {MachineState}
     */
    public async getMachineState(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        const simulated: SimulatedTwin = __regObsToDomainObj(await this.simulatedTwin(machine, __regObsToDomainObj, __regObsToStateVar));
        if (simulated != null){
            return simulated.getState();
        }
        const sl: SortingLineTwin = __regObsToDomainObj(await this.findSortingLine(machine, __regObsToDomainObj, __regObsToStateVar));
        if (sl != null){
            return sl.getState();
        }
        const vg: VacuumGripperTwin = __regObsToDomainObj(await this.findVacuumGripper(machine, __regObsToDomainObj, __regObsToStateVar));
        if (vg != null){
            return vg.getState();
        }
        const cb: ConveyorBeltTwin = __regObsToDomainObj(await this.findConveyorBelt(machine, __regObsToDomainObj, __regObsToStateVar));
        if (cb != null){
            return cb.getState();
        }
        const mp: MultiProcessingTwin = __regObsToDomainObj(await this.findMultiProcessing(machine, __regObsToDomainObj, __regObsToStateVar));
        if (mp != null){
            return mp.getState();
        }
        const hb: HighBayTwin = __regObsToDomainObj(await this.findHighBay(machine, __regObsToDomainObj, __regObsToStateVar));
        if (hb != null){
            return hb.getState();
        }
        return MachineState.IDLE;
    }

    public async getSortingLine01State(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return await this.getMachineState("SortingLine01", __regObsToDomainObj, __regObsToStateVar);
    }

    public async getVacuumGripper02State(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return await this.getMachineState("VacuumGripper02", __regObsToDomainObj, __regObsToStateVar);
    }

    public async getConveyorBelt01State(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return await this.getMachineState("ConveyorBelt01", __regObsToDomainObj, __regObsToStateVar);
    }

    public async getVacuumGripper01State(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return await this.getMachineState("VacuumGripper01", __regObsToDomainObj, __regObsToStateVar);
    }

    public async getMultiProcessing01State(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return await this.getMachineState("MultiProcessing01", __regObsToDomainObj, __regObsToStateVar);
    }

    public async getHighBay01State(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return await this.getMachineState("HighBay01", __regObsToDomainObj, __regObsToStateVar);
    }

    public async getStateText(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        const simulated: SimulatedTwin = __regObsToDomainObj(await this.simulatedTwin(machine, __regObsToDomainObj, __regObsToStateVar));
        if (simulated != null){
            return "State: " + this.stateName(simulated.getState(), __regObsToDomainObj, __regObsToStateVar) + " \u2014 " + simulated.getStateName();
        }
        return "State: " + await this.stateOf(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getSummaryText(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        const simulated: SimulatedTwin = __regObsToDomainObj(await this.simulatedTwin(machine, __regObsToDomainObj, __regObsToStateVar));
        if (simulated != null){
            return "heat level " + simulated.getHeatLevel() + ", overload " + simulated.getOverloadPercent() + " %, overheating events " + simulated.getOverheatingCounter();
        }
        const sl: SortingLineTwin = __regObsToDomainObj(await this.findSortingLine(machine, __regObsToDomainObj, __regObsToStateVar));
        if (sl != null){
            return "conveyor " + this.onOff(sl.isConveyorRunning(), __regObsToDomainObj, __regObsToStateVar) + ", colour " + this.colourName(sl.getColorPresent(), __regObsToDomainObj, __regObsToStateVar) + ", branch " + this.branchName(sl.getEjectedToBranch(), __regObsToDomainObj, __regObsToStateVar);
        }
        const vg: VacuumGripperTwin = __regObsToDomainObj(await this.findVacuumGripper(machine, __regObsToDomainObj, __regObsToStateVar));
        if (vg != null){
            return "rotation " + this.oneDecimal(vg.getRotation(), __regObsToDomainObj, __regObsToStateVar) + "\u00b0, height " + vg.getHeight() + " mm, forward " + vg.getForward() + " mm";
        }
        const cb: ConveyorBeltTwin = __regObsToDomainObj(await this.findConveyorBelt(machine, __regObsToDomainObj, __regObsToStateVar));
        if (cb != null){
            return "forward " + this.yesNo(cb.isForward(), __regObsToDomainObj, __regObsToStateVar) + ", running " + this.yesNo(cb.isConveyorRunning(), __regObsToDomainObj, __regObsToStateVar);
        }
        const mp: MultiProcessingTwin = __regObsToDomainObj(await this.findMultiProcessing(machine, __regObsToDomainObj, __regObsToStateVar));
        if (mp != null){
            return "gripper " + this.positionName(mp.getGripperPosition(), __regObsToDomainObj, __regObsToStateVar) + ", oven sensor " + this.yesNo(mp.isSensOven(), __regObsToDomainObj, __regObsToStateVar) + ", compressor " + this.onOff(mp.isCompressorOn(), __regObsToDomainObj, __regObsToStateVar);
        }
        const hb: HighBayTwin = __regObsToDomainObj(await this.findHighBay(machine, __regObsToDomainObj, __regObsToStateVar));
        if (hb != null){
            let conveyor: string = "idle";
            if (hb.isConveyorForward()){
                conveyor = "forward";
            } else if (hb.isConveyorBackward()){
                conveyor = "backward";
            }
            return "horizontal " + hb.getHorizontal() + ", height " + hb.getHeight() + ", conveyor " + conveyor;
        }
        return Monitoring.NO_DATA;
    }

    /**
     * The newest {@link #CHART_POINTS} activity samples of the machine as one series: value 1 while
     * the machine was RUNNING, 0 otherwise, in creation order.
     * 
     * <p>This method runs on every change-detection cycle, and the chart component redraws its whole
     * SVG, animated, whenever its input object changes. The backend adds and deletes one sample per
     * machine every second, so rebuilding at every change kept the browser busy (a measured 45 to 90
     * percent of one core for six charts, even with nothing else changing). The same object is
     * therefore returned while the samples are unchanged, and after a change a new one is built at
     * most once per {@link #chartRefreshMillis} (5 seconds, about 20 percent of a core).
     * @param {string} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {TimeSeriesData}
     */
    public async getChartData(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<TimeSeriesData> {
        const own: Array<ChartSample> = (await GemListUtil.toArraySync(await this.ownSamples(machine, __regObsToDomainObj, __regObsToStateVar)));
        const key: string = await this.fingerprint(own, __regObsToDomainObj, __regObsToStateVar);
        const cached: TimeSeriesData = /* get */this.chartCache.get(machine);
        if (cached != null){
            if (key === /* get */this.chartKeys.get(machine)){
                return cached;
            }
            const builtAt: number = /* get */this.chartBuiltAt.get(machine);
            if (builtAt != null && /* currentTimeMillis */Date.now() - /* longValue */builtAt < this.chartRefreshMillis){
                return cached;
            }
        }
        const data: TimeSeriesDataBuilder = new TimeSeriesDataBuilder();
        const series: TimeSeriesBuilder = new TimeSeriesBuilder().identifier(1).color(((v) => { if (v == null) throw new Error('NullPointerException'); return v; })("#00549F")).name("running");
        for(let i: number = 0; i < /* size */(<number>own.length); i++) {{
            const s: ChartSample = /* get */own[i];
            series.addDatapoints(new TimeSeriesDataPointBuilder().timestamp(s.timestamp()).value(s.running() ? 1.0 : 0.0));
        };}
        data.addSeries(series);
        /* put */this.chartCache.set(machine, data);
        /* put */this.chartKeys.set(machine, key);
        /* put */this.chartBuiltAt.set(machine, /* currentTimeMillis */Date.now());
        return data;
    }

    /**
     * Sets the minimum time between two rebuilds of a card's chart (0 rebuilds at every change).
     * @param {number} millis
     */
    public setChartRefreshMillis(millis: number) {
        this.chartRefreshMillis = millis;
    }

    /**
     * The newest {@link #CHART_POINTS} samples of one machine, oldest first (by id): the simulated
     * samples while a run is active, the live activity samples otherwise.
     * @param {string} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {ChartSample[]}
     * @private
     */
    /*private*/ async ownSamples(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<ChartSample>> {
        const own: Array<ChartSample> = <any>([]);
        if (this.isSimulationActive(__regObsToDomainObj, __regObsToStateVar)){
            if ((await GemListUtil.toArraySync(__regObsToStateVar(await this.getSimulatedSamples(__regObsToDomainObj, __regObsToStateVar), "_simulatedSamples"))) != null){
                for (let s of ((await GemListUtil.toArraySync(__regObsToStateVar(await this.getSimulatedSamples(__regObsToDomainObj, __regObsToStateVar), "_simulatedSamples"))))) {
                    __regObsToDomainObj(s);
                    {
                        if (machine === s.getMachineName()){
                            /* add */(own.push(new ChartSample(s.getGemId(), s.getTimestamp(), s.isRunning()))>0);
                        }
                    }
                }
            }
        } else if ((await GemListUtil.toArraySync(__regObsToStateVar(await this.getActivitySamples(__regObsToDomainObj, __regObsToStateVar), "_activitySamples"))) != null){
            for (let s of ((await GemListUtil.toArraySync(__regObsToStateVar(await this.getActivitySamples(__regObsToDomainObj, __regObsToStateVar), "_activitySamples"))))) {
                __regObsToDomainObj(s);
                {
                    if (machine === s.getMachineName()){
                        /* add */(own.push(new ChartSample(s.getGemId(), s.getTimestamp(), s.isRunning()))>0);
                    }
                }
            }
        }
        for(let i: number = 1; i < /* size */(<number>own.length); i++) {{
            const current: ChartSample = /* get */own[i];
            let j: number = i - 1;
            while((j >= 0 && /* get */own[j].id() > current.id())) {{
                /* set */(own[j + 1] = /* get */own[j]);
                j--;
            }};
            /* set */(own[j + 1] = current);
        };}
        const newest: Array<ChartSample> = <any>([]);
        const start: number = /* size */(<number>own.length) > Monitoring.CHART_POINTS ? /* size */(<number>own.length) - Monitoring.CHART_POINTS : 0;
        for(let i: number = start; i < /* size */(<number>own.length); i++) {{
            /* add */(newest.push(/* get */own[i])>0);
        };}
        return newest;
    }

    /**
     * Identifies the content of a sample list: the source, and ids and running flags in order.
     * @param {ChartSample[]} samples
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     * @private
     */
    /*private*/ async fingerprint(samples: Array<ChartSample>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        const key: { str: string, toString: Function } = { str: this.isSimulationActive(__regObsToDomainObj, __regObsToStateVar) ? "sim:" : "live:", toString: function() { return this.str; } };
        for(let i: number = 0; i < /* size */(<number>samples.length); i++) {{
            const s: ChartSample = /* get */samples[i];
            /* append */(sb => { sb.str += <any>';'; return sb; })(/* append */(sb => { sb.str += <any>s.running() ? "r" : "i"; return sb; })(/* append */(sb => { sb.str += <any>s.id(); return sb; })(key)));
        };}
        return /* toString */key.str;
    }

    /**
     * The details of the selected machine: its state and every attribute of SRS Table 3.1 for its
     * machine type, one "name: value" line each. Empty while no machine is selected.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     */
    public async getDetailLines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        const live: Array<string> = (await GemListUtil.toArraySync(await this.liveDetailLines(__regObsToDomainObj, __regObsToStateVar)));
        const machine: string = __regObsToStateVar(this.getSelectedMachine(__regObsToDomainObj, __regObsToStateVar), "_selectedMachine");
        const simulated: SimulatedTwin = machine == null ? null : __regObsToDomainObj(await this.simulatedTwin(machine, __regObsToDomainObj, __regObsToStateVar));
        if (simulated == null){
            return live;
        }
        const lines: Array<string> = <any>([]);
        for(let i: number = 0; i < /* size */(<number>live.length); i++) {{
            /* add */(lines.push("live \u00b7 " + /* get */live[i])>0);
        };}
        /* add */(lines.push("simulation \u00b7 state: " + this.stateName(simulated.getState(), __regObsToDomainObj, __regObsToStateVar))>0);
        /* add */(lines.push("simulation \u00b7 stateName: " + simulated.getStateName())>0);
        /* add */(lines.push("simulation \u00b7 overload: " + simulated.getOverloadPercent() + " % of the overheating threshold")>0);
        /* add */(lines.push("simulation \u00b7 overheatingCounter: " + simulated.getOverheatingCounter())>0);
        return lines;
    }

    /**
     * The live attributes of the selected machine (SRS Table 3.1), one line each.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     * @private
     */
    /*private*/ async liveDetailLines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        const lines: Array<string> = <any>([]);
        const machine: string = __regObsToStateVar(this.getSelectedMachine(__regObsToDomainObj, __regObsToStateVar), "_selectedMachine");
        if (machine == null || machine.length === 0){
            return lines;
        }
        const sl: SortingLineTwin = __regObsToDomainObj(await this.findSortingLine(machine, __regObsToDomainObj, __regObsToStateVar));
        if (sl != null){
            /* add */(lines.push("state: " + this.stateName(sl.getState(), __regObsToDomainObj, __regObsToStateVar))>0);
            /* add */(lines.push("conveyorRunning: " + this.bool(sl.isConveyorRunning(), __regObsToDomainObj, __regObsToStateVar))>0);
            /* add */(lines.push("colorPresent: " + this.colourName(sl.getColorPresent(), __regObsToDomainObj, __regObsToStateVar))>0);
            /* add */(lines.push("ejectedToBranch: " + this.branchName(sl.getEjectedToBranch(), __regObsToDomainObj, __regObsToStateVar))>0);
            return lines;
        }
        const vg: VacuumGripperTwin = __regObsToDomainObj(await this.findVacuumGripper(machine, __regObsToDomainObj, __regObsToStateVar));
        if (vg != null){
            /* add */(lines.push("state: " + this.stateName(vg.getState(), __regObsToDomainObj, __regObsToStateVar))>0);
            /* add */(lines.push("rotation: " + this.oneDecimal(vg.getRotation(), __regObsToDomainObj, __regObsToStateVar))>0);
            /* add */(lines.push("height: " + vg.getHeight())>0);
            /* add */(lines.push("forward: " + vg.getForward())>0);
            return lines;
        }
        const cb: ConveyorBeltTwin = __regObsToDomainObj(await this.findConveyorBelt(machine, __regObsToDomainObj, __regObsToStateVar));
        if (cb != null){
            /* add */(lines.push("state: " + this.stateName(cb.getState(), __regObsToDomainObj, __regObsToStateVar))>0);
            /* add */(lines.push("forward: " + this.bool(cb.isForward(), __regObsToDomainObj, __regObsToStateVar))>0);
            /* add */(lines.push("conveyorRunning: " + this.bool(cb.isConveyorRunning(), __regObsToDomainObj, __regObsToStateVar))>0);
            return lines;
        }
        const mp: MultiProcessingTwin = __regObsToDomainObj(await this.findMultiProcessing(machine, __regObsToDomainObj, __regObsToStateVar));
        if (mp != null){
            /* add */(lines.push("state: " + this.stateName(mp.getState(), __regObsToDomainObj, __regObsToStateVar))>0);
            /* add */(lines.push("gripperPosition: " + this.positionName(mp.getGripperPosition(), __regObsToDomainObj, __regObsToStateVar))>0);
            /* add */(lines.push("turntablePosVacuum: " + this.bool(mp.isTurntablePosVacuum(), __regObsToDomainObj, __regObsToStateVar))>0);
            /* add */(lines.push("turntablePosBelt: " + this.bool(mp.isTurntablePosBelt(), __regObsToDomainObj, __regObsToStateVar))>0);
            /* add */(lines.push("turntablePosSaw: " + this.bool(mp.isTurntablePosSaw(), __regObsToDomainObj, __regObsToStateVar))>0);
            /* add */(lines.push("sensOven: " + this.bool(mp.isSensOven(), __regObsToDomainObj, __regObsToStateVar))>0);
            /* add */(lines.push("ovenLight: " + this.bool(mp.isOvenLight(), __regObsToDomainObj, __regObsToStateVar))>0);
            /* add */(lines.push("compressorOn: " + this.bool(mp.isCompressorOn(), __regObsToDomainObj, __regObsToStateVar))>0);
            return lines;
        }
        const hb: HighBayTwin = __regObsToDomainObj(await this.findHighBay(machine, __regObsToDomainObj, __regObsToStateVar));
        if (hb != null){
            /* add */(lines.push("state: " + this.stateName(hb.getState(), __regObsToDomainObj, __regObsToStateVar))>0);
            /* add */(lines.push("cantileverForward: " + this.bool(hb.isCantileverForward(), __regObsToDomainObj, __regObsToStateVar))>0);
            /* add */(lines.push("cantileverBackward: " + this.bool(hb.isCantileverBackward(), __regObsToDomainObj, __regObsToStateVar))>0);
            /* add */(lines.push("cantileverUp: " + this.bool(hb.isCantileverUp(), __regObsToDomainObj, __regObsToStateVar))>0);
            /* add */(lines.push("cantileverDown: " + this.bool(hb.isCantileverDown(), __regObsToDomainObj, __regObsToStateVar))>0);
            /* add */(lines.push("conveyorForward: " + this.bool(hb.isConveyorForward(), __regObsToDomainObj, __regObsToStateVar))>0);
            /* add */(lines.push("conveyorBackward: " + this.bool(hb.isConveyorBackward(), __regObsToDomainObj, __regObsToStateVar))>0);
            /* add */(lines.push("horizontal: " + hb.getHorizontal())>0);
            /* add */(lines.push("height: " + hb.getHeight())>0);
            return lines;
        }
        /* add */(lines.push(Monitoring.NO_DATA)>0);
        return lines;
    }

    /**
     * Click handler of a card: opens the details of that machine.
     * @param {string} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public openDetails(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (v: void) => {
            this.setSelectedMachine(machine);
            this.setDetailsOpen(true);
        };
    }

    /*private*/ async stateOf(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        const sl: SortingLineTwin = __regObsToDomainObj(await this.findSortingLine(machine, __regObsToDomainObj, __regObsToStateVar));
        if (sl != null){
            return this.stateName(sl.getState(), __regObsToDomainObj, __regObsToStateVar);
        }
        const vg: VacuumGripperTwin = __regObsToDomainObj(await this.findVacuumGripper(machine, __regObsToDomainObj, __regObsToStateVar));
        if (vg != null){
            return this.stateName(vg.getState(), __regObsToDomainObj, __regObsToStateVar);
        }
        const cb: ConveyorBeltTwin = __regObsToDomainObj(await this.findConveyorBelt(machine, __regObsToDomainObj, __regObsToStateVar));
        if (cb != null){
            return this.stateName(cb.getState(), __regObsToDomainObj, __regObsToStateVar);
        }
        const mp: MultiProcessingTwin = __regObsToDomainObj(await this.findMultiProcessing(machine, __regObsToDomainObj, __regObsToStateVar));
        if (mp != null){
            return this.stateName(mp.getState(), __regObsToDomainObj, __regObsToStateVar);
        }
        const hb: HighBayTwin = __regObsToDomainObj(await this.findHighBay(machine, __regObsToDomainObj, __regObsToStateVar));
        if (hb != null){
            return this.stateName(hb.getState(), __regObsToDomainObj, __regObsToStateVar);
        }
        return Monitoring.NO_DATA;
    }

    /*private*/ async findSortingLine(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<SortingLineTwin> {
        if ((await GemListUtil.toArraySync(__regObsToStateVar(await this.getSortingLineTwins(__regObsToDomainObj, __regObsToStateVar), "_sortingLineTwins"))) != null){
            for (let t of ((await GemListUtil.toArraySync(__regObsToStateVar(await this.getSortingLineTwins(__regObsToDomainObj, __regObsToStateVar), "_sortingLineTwins"))))) {
                __regObsToDomainObj(t);
                {
                    if (machine === t.getMachineName()){
                        return t;
                    }
                }
            }
        }
        return null;
    }

    /*private*/ async findVacuumGripper(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<VacuumGripperTwin> {
        if ((await GemListUtil.toArraySync(__regObsToStateVar(await this.getVacuumGripperTwins(__regObsToDomainObj, __regObsToStateVar), "_vacuumGripperTwins"))) != null){
            for (let t of ((await GemListUtil.toArraySync(__regObsToStateVar(await this.getVacuumGripperTwins(__regObsToDomainObj, __regObsToStateVar), "_vacuumGripperTwins"))))) {
                __regObsToDomainObj(t);
                {
                    if (machine === t.getMachineName()){
                        return t;
                    }
                }
            }
        }
        return null;
    }

    /*private*/ async findConveyorBelt(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<ConveyorBeltTwin> {
        if ((await GemListUtil.toArraySync(__regObsToStateVar(await this.getConveyorBeltTwins(__regObsToDomainObj, __regObsToStateVar), "_conveyorBeltTwins"))) != null){
            for (let t of ((await GemListUtil.toArraySync(__regObsToStateVar(await this.getConveyorBeltTwins(__regObsToDomainObj, __regObsToStateVar), "_conveyorBeltTwins"))))) {
                __regObsToDomainObj(t);
                {
                    if (machine === t.getMachineName()){
                        return t;
                    }
                }
            }
        }
        return null;
    }

    /*private*/ async findMultiProcessing(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MultiProcessingTwin> {
        if ((await GemListUtil.toArraySync(__regObsToStateVar(await this.getMultiProcessingTwins(__regObsToDomainObj, __regObsToStateVar), "_multiProcessingTwins"))) != null){
            for (let t of ((await GemListUtil.toArraySync(__regObsToStateVar(await this.getMultiProcessingTwins(__regObsToDomainObj, __regObsToStateVar), "_multiProcessingTwins"))))) {
                __regObsToDomainObj(t);
                {
                    if (machine === t.getMachineName()){
                        return t;
                    }
                }
            }
        }
        return null;
    }

    /*private*/ async findHighBay(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<HighBayTwin> {
        if ((await GemListUtil.toArraySync(__regObsToStateVar(await this.getHighBayTwins(__regObsToDomainObj, __regObsToStateVar), "_highBayTwins"))) != null){
            for (let t of ((await GemListUtil.toArraySync(__regObsToStateVar(await this.getHighBayTwins(__regObsToDomainObj, __regObsToStateVar), "_highBayTwins"))))) {
                __regObsToDomainObj(t);
                {
                    if (machine === t.getMachineName()){
                        return t;
                    }
                }
            }
        }
        return null;
    }

    /*private*/ stateName(state: MachineState, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (state === MachineState.RUNNING){
            return "RUNNING";
        }
        if (state === MachineState.OVERHEATED){
            return "OVERHEATED";
        }
        return "IDLE";
    }

    /*private*/ colourName(colour: Colour, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (colour === Colour.RED){
            return "RED";
        }
        if (colour === Colour.BLUE){
            return "BLUE";
        }
        if (colour === Colour.WHITE){
            return "WHITE";
        }
        return "NONE";
    }

    /*private*/ branchName(branch: Branch, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (branch === Branch.LEFT){
            return "LEFT";
        }
        if (branch === Branch.MIDDLE){
            return "MIDDLE";
        }
        if (branch === Branch.RIGHT){
            return "RIGHT";
        }
        return "NONE";
    }

    /*private*/ positionName(position: GripperPosition, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (position === GripperPosition.OVEN){
            return "OVEN";
        }
        if (position === GripperPosition.MOVING){
            return "MOVING";
        }
        if (position === GripperPosition.TURNTABLE){
            return "TURNTABLE";
        }
        return "NONE";
    }

    /*private*/ bool(value: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return value != null && /* booleanValue */value ? "true" : "false";
    }

    /*private*/ yesNo(value: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return value != null && /* booleanValue */value ? "yes" : "no";
    }

    /*private*/ onOff(value: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return value != null && /* booleanValue */value ? "on" : "off";
    }

    /**
     * A number with one decimal, formatted by hand so that Java and the transpiled code agree.
     * @param {number} value
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     * @private
     */
    /*private*/ oneDecimal(value: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        const v: number = value == null ? 0.0 : /* doubleValue */value;
        const tenths: number = Math.round(v * 10);
        const sign: string = tenths < 0 ? "-" : "";
        const abs: number = tenths < 0 ? -tenths : tenths;
        const whole: number = (n => n<0?Math.ceil(n):Math.floor(n))(<number>Math.floor(abs / 10.0));
        const fraction: number = abs - whole * 10;
        return sign + whole + "." + fraction;
    }

    constructor() {
        super();
        this.chartCache = <any>(new Map());
        this.chartKeys = <any>(new Map());
        this.chartBuiltAt = <any>(new Map());
        this.chartRefreshMillis = 5000;
    }
}
Monitoring["__class"] = "gui.Monitoring";
Monitoring["__interfaces"] = ["ftdt.FtdtObserver"];





import { ChartSample } from './ChartSample';

