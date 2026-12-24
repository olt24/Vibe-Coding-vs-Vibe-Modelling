/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { ActivitySample } from 'ftdt/ActivitySample';
import { Branch } from 'ftdt/Branch';
import { Colour } from 'ftdt/Colour';
import { ConveyorBeltTwin } from 'ftdt/ConveyorBeltTwin';
import { GripperPosition } from 'ftdt/GripperPosition';
import { HighBayTwin } from 'ftdt/HighBayTwin';
import { MachineData } from 'ftdt/MachineData';
import { MachineState } from 'ftdt/MachineState';
import { MultiProcessingTwin } from 'ftdt/MultiProcessingTwin';
import { SimPackage } from 'ftdt/SimPackage';
import { SimulatedActivitySample } from 'ftdt/SimulatedActivitySample';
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

@Component({
    standalone: true,
    imports: [...config.imports],
    selector: config.selector,
    templateUrl: config.templateUrl,
    styles: config.styles,
    styleUrls: [...config.styleUrls]
})
/**
 * The monitoring page: one card per machine in process order (SRS Table 1.2) with state, a short
 * summary and a chart of the last 60 activity samples, and a dialog with every Table 3.1
 * attribute of the selected machine.
 * 
 * <p>All helpers read the page parameters on every call, build fresh lists and never change the
 * bound lists, so a change of a twin or of the sample list shows up without a reload.
 * @class
 * @extends MonitoringTOP
 */
export class Monitoring extends MonitoringComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.Monitoring" + this.uniqueIdentifier);
    }

    /**
     * Machines in process order (SRS Table 1.2).
     */
    static PROCESS_ORDER: string[]; public static PROCESS_ORDER_$LI$(): string[] { if (Monitoring.PROCESS_ORDER == null) { Monitoring.PROCESS_ORDER = ["SortingLine01", "VacuumGripper02", "ConveyorBelt01", "VacuumGripper01", "MultiProcessing01", "HighBay01"]; }  return Monitoring.PROCESS_ORDER; }

    static SAMPLE_LIMIT: number = 60;

    static UNKNOWN: string = "unknown";

    /**
     * The chart data last built per machine and the sample fingerprint it was built from.
     */
    /*private*/ charts: Map<string, TimeSeriesData>;

    /*private*/ chartKeys: Map<string, string>;

    /**
     * Where the displayed data comes from; simulated twins add their own label later.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getSourceLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return "Live";
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     */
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
     * Whether a run is active; the schematic shows packages only then.
     * @param {SimulationService} service
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isRunActiveFlag(service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(service);
        return service != null && service.isRunActive();
    }

    /**
     * 
     * @param {string} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public openDetails(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (v) => {
            this.setSelectedMachine(machine);
            this.setDialogOpen(true);
        };
    }

    public async sortingLine01State(sorting: Array<SortingLineTwin>, grippers: Array<VacuumGripperTwin>, belts: Array<ConveyorBeltTwin>, multi: Array<MultiProcessingTwin>, highBays: Array<HighBayTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return await this.getMachineState("SortingLine01", sorting, grippers, belts, multi, highBays, __regObsToDomainObj, __regObsToStateVar);
    }

    public async vacuumGripper02State(sorting: Array<SortingLineTwin>, grippers: Array<VacuumGripperTwin>, belts: Array<ConveyorBeltTwin>, multi: Array<MultiProcessingTwin>, highBays: Array<HighBayTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return await this.getMachineState("VacuumGripper02", sorting, grippers, belts, multi, highBays, __regObsToDomainObj, __regObsToStateVar);
    }

    public async conveyorBelt01State(sorting: Array<SortingLineTwin>, grippers: Array<VacuumGripperTwin>, belts: Array<ConveyorBeltTwin>, multi: Array<MultiProcessingTwin>, highBays: Array<HighBayTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return await this.getMachineState("ConveyorBelt01", sorting, grippers, belts, multi, highBays, __regObsToDomainObj, __regObsToStateVar);
    }

    public async vacuumGripper01State(sorting: Array<SortingLineTwin>, grippers: Array<VacuumGripperTwin>, belts: Array<ConveyorBeltTwin>, multi: Array<MultiProcessingTwin>, highBays: Array<HighBayTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return await this.getMachineState("VacuumGripper01", sorting, grippers, belts, multi, highBays, __regObsToDomainObj, __regObsToStateVar);
    }

    public async multiProcessing01State(sorting: Array<SortingLineTwin>, grippers: Array<VacuumGripperTwin>, belts: Array<ConveyorBeltTwin>, multi: Array<MultiProcessingTwin>, highBays: Array<HighBayTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return await this.getMachineState("MultiProcessing01", sorting, grippers, belts, multi, highBays, __regObsToDomainObj, __regObsToStateVar);
    }

    public async highBay01State(sorting: Array<SortingLineTwin>, grippers: Array<VacuumGripperTwin>, belts: Array<ConveyorBeltTwin>, multi: Array<MultiProcessingTwin>, highBays: Array<HighBayTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return await this.getMachineState("HighBay01", sorting, grippers, belts, multi, highBays, __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * The state of the machine's twin, or null if the twin is not (yet) available.
     * @param {string} machine
     * @param {SortingLineTwin[]} sorting
     * @param {VacuumGripperTwin[]} grippers
     * @param {ConveyorBeltTwin[]} belts
     * @param {MultiProcessingTwin[]} multi
     * @param {HighBayTwin[]} highBays
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {MachineState}
     */
    public async getMachineState(machine: string, sorting: Array<SortingLineTwin>, grippers: Array<VacuumGripperTwin>, belts: Array<ConveyorBeltTwin>, multi: Array<MultiProcessingTwin>, highBays: Array<HighBayTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        const twin: MachineData = __regObsToDomainObj(await this.findTwin(machine, sorting, grippers, belts, multi, highBays, __regObsToDomainObj, __regObsToStateVar));
        return twin == null ? null : twin.getState();
    }

    public async getStateText(machine: string, sorting: Array<SortingLineTwin>, grippers: Array<VacuumGripperTwin>, belts: Array<ConveyorBeltTwin>, multi: Array<MultiProcessingTwin>, highBays: Array<HighBayTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        const twin: MachineData = __regObsToDomainObj(await this.findTwin(machine, sorting, grippers, belts, multi, highBays, __regObsToDomainObj, __regObsToStateVar));
        return "State: " + this.stateOf(twin, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getSummary(machine: string, sorting: Array<SortingLineTwin>, grippers: Array<VacuumGripperTwin>, belts: Array<ConveyorBeltTwin>, multi: Array<MultiProcessingTwin>, highBays: Array<HighBayTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        const s: SortingLineTwin = __regObsToDomainObj(await this.findSorting(machine, sorting, __regObsToDomainObj, __regObsToStateVar));
        if (s != null){
            return "conveyor " + this.onOff(s.isConveyorRunning(), __regObsToDomainObj, __regObsToStateVar) + ", colour " + this.colourText(s.getColorPresent(), __regObsToDomainObj, __regObsToStateVar) + ", branch " + this.branchText(s.getEjectedToBranch(), __regObsToDomainObj, __regObsToStateVar);
        }
        const g: VacuumGripperTwin = __regObsToDomainObj(await this.findGripper(machine, grippers, __regObsToDomainObj, __regObsToStateVar));
        if (g != null){
            return "rotation " + this.oneDecimal(g.getRotation(), __regObsToDomainObj, __regObsToStateVar) + " deg, height " + g.getHeight() + " mm";
        }
        const b: ConveyorBeltTwin = __regObsToDomainObj(await this.findBelt(machine, belts, __regObsToDomainObj, __regObsToStateVar));
        if (b != null){
            return "belt " + this.onOff(b.isConveyorRunning(), __regObsToDomainObj, __regObsToStateVar) + ", forward " + this.onOff(b.isForward(), __regObsToDomainObj, __regObsToStateVar);
        }
        const m: MultiProcessingTwin = __regObsToDomainObj(await this.findMulti(machine, multi, __regObsToDomainObj, __regObsToStateVar));
        if (m != null){
            return "gripper at " + this.positionText(m.getGripperPosition(), __regObsToDomainObj, __regObsToStateVar) + ", oven light " + this.onOff(m.isOvenLight(), __regObsToDomainObj, __regObsToStateVar);
        }
        const h: HighBayTwin = __regObsToDomainObj(await this.findHighBay(machine, highBays, __regObsToDomainObj, __regObsToStateVar));
        if (h != null){
            return "horizontal " + h.getHorizontal() + ", height " + h.getHeight();
        }
        return "no data";
    }

    /**
     * 
     * @param {string} machine
     * @param {SortingLineTwin[]} sorting
     * @param {VacuumGripperTwin[]} grippers
     * @param {ConveyorBeltTwin[]} belts
     * @param {MultiProcessingTwin[]} multi
     * @param {HighBayTwin[]} highBays
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getDialogTitle(machine: string, sorting: Array<SortingLineTwin>, grippers: Array<VacuumGripperTwin>, belts: Array<ConveyorBeltTwin>, multi: Array<MultiProcessingTwin>, highBays: Array<HighBayTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (machine == null || machine.length === 0){
            return "Details";
        }
        return machine;
    }

    /**
     * Machine name, state, timestamp and every Table 3.1 attribute of the type, one row each.
     * @param {string} machine
     * @param {SortingLineTwin[]} sorting
     * @param {VacuumGripperTwin[]} grippers
     * @param {ConveyorBeltTwin[]} belts
     * @param {MultiProcessingTwin[]} multi
     * @param {HighBayTwin[]} highBays
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     */
    public async getDetailRows(machine: string, sorting: Array<SortingLineTwin>, grippers: Array<VacuumGripperTwin>, belts: Array<ConveyorBeltTwin>, multi: Array<MultiProcessingTwin>, highBays: Array<HighBayTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        const rows: Array<string> = <any>([]);
        if (machine == null || machine.length === 0){
            return rows;
        }
        const twin: MachineData = __regObsToDomainObj(await this.findTwin(machine, sorting, grippers, belts, multi, highBays, __regObsToDomainObj, __regObsToStateVar));
        /* add */(rows.push("machineName: " + machine)>0);
        /* add */(rows.push("state: " + this.stateOf(twin, __regObsToDomainObj, __regObsToStateVar))>0);
        if (twin == null){
            return rows;
        }
        /* add */(rows.push("timestamp: " + (twin.getTimestamp() == null ? "-" : /* toString */((d) => { 
if(d == null || d === undefined){
  return null;
}
  const pad = (n) => ('0' + n).slice(-2); 
  let s = d.getUTCFullYear() + '-' + 
         pad(d.getUTCMonth() + 1) + '-' + 
         pad(d.getUTCDate()); 
  s += 'T' + 
         pad(d.getUTCHours()) + ':' + 
         pad(d.getUTCMinutes()) + ':' + 
         pad(d.getUTCSeconds()); 
  if (d.getUTCMilliseconds() > 0) { 
    s += '.' + ('00' + d.getUTCMilliseconds()).slice(-3) + 'Z'; 
  } 
  return s; 
})(
new Date(twin.getTimestamp())
)
))>0);
        const s: SortingLineTwin = __regObsToDomainObj(await this.findSorting(machine, sorting, __regObsToDomainObj, __regObsToStateVar));
        if (s != null){
            /* add */(rows.push("conveyorRunning: " + s.isConveyorRunning())>0);
            /* add */(rows.push("colorPresent: " + this.colourText(s.getColorPresent(), __regObsToDomainObj, __regObsToStateVar))>0);
            /* add */(rows.push("ejectedToBranch: " + this.branchText(s.getEjectedToBranch(), __regObsToDomainObj, __regObsToStateVar))>0);
            return rows;
        }
        const g: VacuumGripperTwin = __regObsToDomainObj(await this.findGripper(machine, grippers, __regObsToDomainObj, __regObsToStateVar));
        if (g != null){
            /* add */(rows.push("rotation: " + this.oneDecimal(g.getRotation(), __regObsToDomainObj, __regObsToStateVar))>0);
            /* add */(rows.push("height: " + g.getHeight())>0);
            /* add */(rows.push("forward: " + g.getForward())>0);
            return rows;
        }
        const b: ConveyorBeltTwin = __regObsToDomainObj(await this.findBelt(machine, belts, __regObsToDomainObj, __regObsToStateVar));
        if (b != null){
            /* add */(rows.push("forward: " + b.isForward())>0);
            /* add */(rows.push("conveyorRunning: " + b.isConveyorRunning())>0);
            return rows;
        }
        const m: MultiProcessingTwin = __regObsToDomainObj(await this.findMulti(machine, multi, __regObsToDomainObj, __regObsToStateVar));
        if (m != null){
            /* add */(rows.push("gripperPosition: " + this.positionText(m.getGripperPosition(), __regObsToDomainObj, __regObsToStateVar))>0);
            /* add */(rows.push("turntablePosVacuum: " + m.isTurntablePosVacuum())>0);
            /* add */(rows.push("turntablePosBelt: " + m.isTurntablePosBelt())>0);
            /* add */(rows.push("turntablePosSaw: " + m.isTurntablePosSaw())>0);
            /* add */(rows.push("sensOven: " + m.isSensOven())>0);
            /* add */(rows.push("ovenLight: " + m.isOvenLight())>0);
            /* add */(rows.push("compressorOn: " + m.isCompressorOn())>0);
            return rows;
        }
        const h: HighBayTwin = __regObsToDomainObj(await this.findHighBay(machine, highBays, __regObsToDomainObj, __regObsToStateVar));
        if (h != null){
            /* add */(rows.push("cantileverForward: " + h.isCantileverForward())>0);
            /* add */(rows.push("cantileverBackward: " + h.isCantileverBackward())>0);
            /* add */(rows.push("cantileverUp: " + h.isCantileverUp())>0);
            /* add */(rows.push("cantileverDown: " + h.isCantileverDown())>0);
            /* add */(rows.push("conveyorForward: " + h.isConveyorForward())>0);
            /* add */(rows.push("conveyorBackward: " + h.isConveyorBackward())>0);
            /* add */(rows.push("horizontal: " + h.getHorizontal())>0);
            /* add */(rows.push("height: " + h.getHeight())>0);
        }
        return rows;
    }

    /**
     * The newest 60 samples of the machine in creation order as a 0/1 series. Samples get
     * increasing ids when they are written, so the id gives the time order.
     * @param {string} machine
     * @param {ActivitySample[]} samples
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {TimeSeriesData}
     */
    public async getChartData(machine: string, samples: Array<ActivitySample>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<TimeSeriesData> {
        const key: string = await this.fingerprint(machine, samples, __regObsToDomainObj, __regObsToStateVar);
        if ((key === /* get */this.chartKeys.get(machine)) && /* get */this.charts.get(machine) != null){
            return /* get */this.charts.get(machine);
        }
        const data: TimeSeriesData = await this.buildChartData(machine, samples, __regObsToDomainObj, __regObsToStateVar);
        /* put */this.chartKeys.set(machine, key);
        /* put */this.charts.set(machine, data);
        return data;
    }

    /**
     * The 0/1 pattern of the machine's newest samples. Only a change of the pattern redraws the
     * chart: every machine gets a new sample each second, and redrawing six animated charts each
     * second keeps the browser busy while a machine that stays idle shows the same picture.
     * @param {string} machine
     * @param {ActivitySample[]} samples
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     * @private
     */
    /*private*/ async fingerprint(machine: string, samples: Array<ActivitySample>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        const own: Array<ActivitySample> = (await GemListUtil.toArraySync(await this.samplesOf(machine, samples, __regObsToDomainObj, __regObsToStateVar)));
        const pattern: { str: string, toString: Function } = { str: "", toString: function() { return this.str; } };
        for(let i: number = 0; i < /* size */(<number>own.length); i++) {{
            /* append */(sb => { sb.str += <any>__regObsToDomainObj(/* get */own[i]).isRunning() ? '1' : '0'; return sb; })(pattern);
        };}
        return /* toString */pattern.str;
    }

    /*private*/ async buildChartData(machine: string, samples: Array<ActivitySample>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<TimeSeriesData> {
        const own: Array<ActivitySample> = (await GemListUtil.toArraySync(await this.samplesOf(machine, samples, __regObsToDomainObj, __regObsToStateVar)));
        const data: TimeSeriesDataBuilder = new TimeSeriesDataBuilder();
        const series: TimeSeriesBuilder = new TimeSeriesBuilder().identifier(this.seriesId(machine, __regObsToDomainObj, __regObsToStateVar)).color(((v) => { if (v == null) throw new Error('NullPointerException'); return v; })("#00549F")).name(machine == null ? "" : machine);
        for(let i: number = 0; i < /* size */(<number>own.length); i++) {{
            const sample: ActivitySample = __regObsToDomainObj(/* get */own[i]);
            series.addDatapoints(new TimeSeriesDataPointBuilder().timestamp(sample.getTimestamp()).value(sample.isRunning() ? 1.0 : 0.0));
        };}
        data.addSeries(series);
        return data;
    }

    /**
     * The 0/1 values the chart shows for a machine, oldest first; the chart data is built from it.
     * @param {string} machine
     * @param {ActivitySample[]} samples
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {ActivitySample[]}
     */
    async samplesOf(machine: string, samples: Array<ActivitySample>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<ActivitySample>> {
        const own: Array<ActivitySample> = <any>([]);
        if (machine == null || samples == null){
            return own;
        }
        for (let sample of samples) {
            __regObsToDomainObj(sample);
            {
                if (sample != null && (machine === sample.getMachineName()) && sample.getTimestamp() != null){
                    let at: number = /* size */(<number>own.length);
                    while((at > 0 && __regObsToDomainObj(/* get */own[at - 1]).getGemId() > sample.getGemId())) {{
                        at--;
                    }};
                    /* add */own.splice(at, 0, sample);
                }
            }
        }
        while((/* size */(<number>own.length) > Monitoring.SAMPLE_LIMIT)) {{
            __regObsToDomainObj(/* remove */own.splice(0, 1)[0]);
        }};
        return own;
    }

    /*private*/ seriesId(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        for(let i: number = 0; i < Monitoring.PROCESS_ORDER_$LI$().length; i++) {{
            if (Monitoring.PROCESS_ORDER_$LI$()[i] === machine){
                return i + 1;
            }
        };}
        return 0;
    }

    /*private*/ async findTwin(machine: string, sorting: Array<SortingLineTwin>, grippers: Array<VacuumGripperTwin>, belts: Array<ConveyorBeltTwin>, multi: Array<MultiProcessingTwin>, highBays: Array<HighBayTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineData> {
        let found: MachineData = __regObsToDomainObj(await this.findSorting(machine, sorting, __regObsToDomainObj, __regObsToStateVar));
        if (found == null){
            found = __regObsToDomainObj(await this.findGripper(machine, grippers, __regObsToDomainObj, __regObsToStateVar));
        }
        if (found == null){
            found = __regObsToDomainObj(await this.findBelt(machine, belts, __regObsToDomainObj, __regObsToStateVar));
        }
        if (found == null){
            found = __regObsToDomainObj(await this.findMulti(machine, multi, __regObsToDomainObj, __regObsToStateVar));
        }
        if (found == null){
            found = __regObsToDomainObj(await this.findHighBay(machine, highBays, __regObsToDomainObj, __regObsToStateVar));
        }
        return found;
    }

    /*private*/ async findSorting(machine: string, twins: Array<SortingLineTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<SortingLineTwin> {
        if (twins != null){
            for (let twin of twins) {
                __regObsToDomainObj(twin);
                {
                    if (twin != null && machine != null && (machine === twin.getMachineName())){
                        return twin;
                    }
                }
            }
        }
        return null;
    }

    /*private*/ async findGripper(machine: string, twins: Array<VacuumGripperTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<VacuumGripperTwin> {
        if (twins != null){
            for (let twin of twins) {
                __regObsToDomainObj(twin);
                {
                    if (twin != null && machine != null && (machine === twin.getMachineName())){
                        return twin;
                    }
                }
            }
        }
        return null;
    }

    /*private*/ async findBelt(machine: string, twins: Array<ConveyorBeltTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<ConveyorBeltTwin> {
        if (twins != null){
            for (let twin of twins) {
                __regObsToDomainObj(twin);
                {
                    if (twin != null && machine != null && (machine === twin.getMachineName())){
                        return twin;
                    }
                }
            }
        }
        return null;
    }

    /*private*/ async findMulti(machine: string, twins: Array<MultiProcessingTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MultiProcessingTwin> {
        if (twins != null){
            for (let twin of twins) {
                __regObsToDomainObj(twin);
                {
                    if (twin != null && machine != null && (machine === twin.getMachineName())){
                        return twin;
                    }
                }
            }
        }
        return null;
    }

    /*private*/ async findHighBay(machine: string, twins: Array<HighBayTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<HighBayTwin> {
        if (twins != null){
            for (let twin of twins) {
                __regObsToDomainObj(twin);
                {
                    if (twin != null && machine != null && (machine === twin.getMachineName())){
                        return twin;
                    }
                }
            }
        }
        return null;
    }

    /*private*/ stateOf(twin: MachineData, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(twin);
        if (twin == null || twin.getState() == null){
            return Monitoring.UNKNOWN;
        }
        return /* Enum.name */MachineState[twin.getState()];
    }

    /*private*/ colourText(value: Colour, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return value == null ? Monitoring.UNKNOWN : /* Enum.name */Colour[value];
    }

    /*private*/ branchText(value: Branch, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return value == null ? Monitoring.UNKNOWN : /* Enum.name */Branch[value];
    }

    /*private*/ positionText(value: GripperPosition, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return value == null ? Monitoring.UNKNOWN : /* Enum.name */GripperPosition[value];
    }

    /*private*/ onOff(value: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return value ? "on" : "off";
    }

    /**
     * One decimal place, the same text in Java and in the browser (no locale, no exponent).
     * @param {number} value
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    oneDecimal(value: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        const tenths: number = Math.round(Math.abs(value) * 10.0);
        const sign: string = value < 0 && tenths !== 0 ? "-" : "";
        return sign + ((n => n<0?Math.ceil(n):Math.floor(n))(tenths / 10)) + "." + (tenths % 10);
    }

    /*private*/ simulatedCharts: Map<string, TimeSeriesData>;

    /*private*/ simulatedChartKeys: Map<string, string>;

    /**
     * Whether a run is active, so that the simulated twins are shown.
     * @param {SimulationService} service
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     * @private
     */
    /*private*/ simulating(service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(service);
        return service != null && service.isRunActive();
    }

    /**
     * The label of the data source: "Live", or the active run (MON-5).
     * @param {SimulationService} service
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public sourceInfo(service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(service);
        if (this.simulating(service, __regObsToDomainObj, __regObsToStateVar)){
            return "Simulation \u2014 run " + service.getActiveRunId();
        }
        return this.getSourceLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    /*private*/ async findSimulated(machine: string, twins: Array<SimulatedTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<SimulatedTwin> {
        if (machine == null || twins == null){
            return null;
        }
        for(let i: number = 0; i < /* size */(<number>twins.length); i++) {{
            const twin: SimulatedTwin = __regObsToDomainObj(/* get */twins[i]);
            if (twin != null && (machine === twin.getMachineName())){
                return twin;
            }
        };}
        return null;
    }

    /**
     * The state for the schematic: the simulated twin's during a run, otherwise the live one.
     * @param {string} machine
     * @param {SortingLineTwin[]} sorting
     * @param {VacuumGripperTwin[]} grippers
     * @param {ConveyorBeltTwin[]} belts
     * @param {MultiProcessingTwin[]} multi
     * @param {HighBayTwin[]} highBays
     * @param {SimulatedTwin[]} simulated
     * @param {SimulationService} service
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {MachineState}
     */
    public async shownState(machine: string, sorting: Array<SortingLineTwin>, grippers: Array<VacuumGripperTwin>, belts: Array<ConveyorBeltTwin>, multi: Array<MultiProcessingTwin>, highBays: Array<HighBayTwin>, simulated: Array<SimulatedTwin>, service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        __regObsToDomainObj(service);
        if (this.simulating(service, __regObsToDomainObj, __regObsToStateVar)){
            const twin: SimulatedTwin = __regObsToDomainObj(await this.findSimulated(machine, simulated, __regObsToDomainObj, __regObsToStateVar));
            if (twin != null){
                return twin.getState();
            }
        }
        return await this.getMachineState(machine, sorting, grippers, belts, multi, highBays, __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * 
     * @param {SortingLineTwin[]} sorting
     * @param {VacuumGripperTwin[]} grippers
     * @param {ConveyorBeltTwin[]} belts
     * @param {MultiProcessingTwin[]} multi
     * @param {HighBayTwin[]} highBays
     * @param {SimulatedTwin[]} simulated
     * @param {SimulationService} service
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {MachineState}
     */
    public async sortingLine01Shown(sorting: Array<SortingLineTwin>, grippers: Array<VacuumGripperTwin>, belts: Array<ConveyorBeltTwin>, multi: Array<MultiProcessingTwin>, highBays: Array<HighBayTwin>, simulated: Array<SimulatedTwin>, service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        __regObsToDomainObj(service);
        return await this.shownState("SortingLine01", sorting, grippers, belts, multi, highBays, simulated, service, __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * 
     * @param {SortingLineTwin[]} sorting
     * @param {VacuumGripperTwin[]} grippers
     * @param {ConveyorBeltTwin[]} belts
     * @param {MultiProcessingTwin[]} multi
     * @param {HighBayTwin[]} highBays
     * @param {SimulatedTwin[]} simulated
     * @param {SimulationService} service
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {MachineState}
     */
    public async vacuumGripper02Shown(sorting: Array<SortingLineTwin>, grippers: Array<VacuumGripperTwin>, belts: Array<ConveyorBeltTwin>, multi: Array<MultiProcessingTwin>, highBays: Array<HighBayTwin>, simulated: Array<SimulatedTwin>, service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        __regObsToDomainObj(service);
        return await this.shownState("VacuumGripper02", sorting, grippers, belts, multi, highBays, simulated, service, __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * 
     * @param {SortingLineTwin[]} sorting
     * @param {VacuumGripperTwin[]} grippers
     * @param {ConveyorBeltTwin[]} belts
     * @param {MultiProcessingTwin[]} multi
     * @param {HighBayTwin[]} highBays
     * @param {SimulatedTwin[]} simulated
     * @param {SimulationService} service
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {MachineState}
     */
    public async conveyorBelt01Shown(sorting: Array<SortingLineTwin>, grippers: Array<VacuumGripperTwin>, belts: Array<ConveyorBeltTwin>, multi: Array<MultiProcessingTwin>, highBays: Array<HighBayTwin>, simulated: Array<SimulatedTwin>, service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        __regObsToDomainObj(service);
        return await this.shownState("ConveyorBelt01", sorting, grippers, belts, multi, highBays, simulated, service, __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * 
     * @param {SortingLineTwin[]} sorting
     * @param {VacuumGripperTwin[]} grippers
     * @param {ConveyorBeltTwin[]} belts
     * @param {MultiProcessingTwin[]} multi
     * @param {HighBayTwin[]} highBays
     * @param {SimulatedTwin[]} simulated
     * @param {SimulationService} service
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {MachineState}
     */
    public async vacuumGripper01Shown(sorting: Array<SortingLineTwin>, grippers: Array<VacuumGripperTwin>, belts: Array<ConveyorBeltTwin>, multi: Array<MultiProcessingTwin>, highBays: Array<HighBayTwin>, simulated: Array<SimulatedTwin>, service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        __regObsToDomainObj(service);
        return await this.shownState("VacuumGripper01", sorting, grippers, belts, multi, highBays, simulated, service, __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * 
     * @param {SortingLineTwin[]} sorting
     * @param {VacuumGripperTwin[]} grippers
     * @param {ConveyorBeltTwin[]} belts
     * @param {MultiProcessingTwin[]} multi
     * @param {HighBayTwin[]} highBays
     * @param {SimulatedTwin[]} simulated
     * @param {SimulationService} service
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {MachineState}
     */
    public async multiProcessing01Shown(sorting: Array<SortingLineTwin>, grippers: Array<VacuumGripperTwin>, belts: Array<ConveyorBeltTwin>, multi: Array<MultiProcessingTwin>, highBays: Array<HighBayTwin>, simulated: Array<SimulatedTwin>, service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        __regObsToDomainObj(service);
        return await this.shownState("MultiProcessing01", sorting, grippers, belts, multi, highBays, simulated, service, __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * 
     * @param {SortingLineTwin[]} sorting
     * @param {VacuumGripperTwin[]} grippers
     * @param {ConveyorBeltTwin[]} belts
     * @param {MultiProcessingTwin[]} multi
     * @param {HighBayTwin[]} highBays
     * @param {SimulatedTwin[]} simulated
     * @param {SimulationService} service
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {MachineState}
     */
    public async highBay01Shown(sorting: Array<SortingLineTwin>, grippers: Array<VacuumGripperTwin>, belts: Array<ConveyorBeltTwin>, multi: Array<MultiProcessingTwin>, highBays: Array<HighBayTwin>, simulated: Array<SimulatedTwin>, service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        __regObsToDomainObj(service);
        return await this.shownState("HighBay01", sorting, grippers, belts, multi, highBays, simulated, service, __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * The card state: the simulated state with its Table 4.2 name during a run.
     * @param {string} machine
     * @param {SortingLineTwin[]} sorting
     * @param {VacuumGripperTwin[]} grippers
     * @param {ConveyorBeltTwin[]} belts
     * @param {MultiProcessingTwin[]} multi
     * @param {HighBayTwin[]} highBays
     * @param {SimulatedTwin[]} simulated
     * @param {SimulationService} service
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async cardStateInfo(machine: string, sorting: Array<SortingLineTwin>, grippers: Array<VacuumGripperTwin>, belts: Array<ConveyorBeltTwin>, multi: Array<MultiProcessingTwin>, highBays: Array<HighBayTwin>, simulated: Array<SimulatedTwin>, service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(service);
        if (this.simulating(service, __regObsToDomainObj, __regObsToStateVar)){
            const twin: SimulatedTwin = __regObsToDomainObj(await this.findSimulated(machine, simulated, __regObsToDomainObj, __regObsToStateVar));
            if (twin != null){
                return "State: " + SimulatedTwinLogic.stateText(/* Enum.name */MachineState[twin.getState()], twin.getStateName());
            }
        }
        return await this.getStateText(machine, sorting, grippers, belts, multi, highBays, __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * The card summary: overload and counter of the simulated twin during a run.
     * @param {string} machine
     * @param {SortingLineTwin[]} sorting
     * @param {VacuumGripperTwin[]} grippers
     * @param {ConveyorBeltTwin[]} belts
     * @param {MultiProcessingTwin[]} multi
     * @param {HighBayTwin[]} highBays
     * @param {SimulatedTwin[]} simulated
     * @param {SimulationService} service
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async cardSummaryInfo(machine: string, sorting: Array<SortingLineTwin>, grippers: Array<VacuumGripperTwin>, belts: Array<ConveyorBeltTwin>, multi: Array<MultiProcessingTwin>, highBays: Array<HighBayTwin>, simulated: Array<SimulatedTwin>, service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(service);
        if (this.simulating(service, __regObsToDomainObj, __regObsToStateVar)){
            const twin: SimulatedTwin = __regObsToDomainObj(await this.findSimulated(machine, simulated, __regObsToDomainObj, __regObsToStateVar));
            if (twin != null){
                return SimulatedTwinLogic.summaryText(twin.getOverloadPercent(), twin.getOverheatingCounter());
            }
        }
        return await this.getSummary(machine, sorting, grippers, belts, multi, highBays, __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * The detail rows: during a run the live rows labelled "live" and the simulated ones.
     * @param {string} machine
     * @param {SortingLineTwin[]} sorting
     * @param {VacuumGripperTwin[]} grippers
     * @param {ConveyorBeltTwin[]} belts
     * @param {MultiProcessingTwin[]} multi
     * @param {HighBayTwin[]} highBays
     * @param {SimulatedTwin[]} simulated
     * @param {SimulationService} service
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     */
    public async detailRowsInfo(machine: string, sorting: Array<SortingLineTwin>, grippers: Array<VacuumGripperTwin>, belts: Array<ConveyorBeltTwin>, multi: Array<MultiProcessingTwin>, highBays: Array<HighBayTwin>, simulated: Array<SimulatedTwin>, service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        __regObsToDomainObj(service);
        const live: Array<string> = (await GemListUtil.toArraySync(await this.getDetailRows(machine, sorting, grippers, belts, multi, highBays, __regObsToDomainObj, __regObsToStateVar)));
        if (!this.simulating(service, __regObsToDomainObj, __regObsToStateVar) || /* isEmpty */(live.length == 0)){
            return live;
        }
        const twin: SimulatedTwin = __regObsToDomainObj(await this.findSimulated(machine, simulated, __regObsToDomainObj, __regObsToStateVar));
        const rows: Array<string> = <any>([]);
        for(let i: number = 0; i < /* size */(<number>live.length); i++) {{
            /* add */(rows.push("live " + /* get */live[i])>0);
        };}
        if (twin != null){
            /* add */(rows.push("simulation state: " + /* Enum.name */MachineState[twin.getState()])>0);
            /* add */(rows.push("simulation stateName: " + twin.getStateName())>0);
            /* add */(rows.push("simulation overload: " + twin.getOverloadPercent() + " % of HEAT_THRESHOLD")>0);
            /* add */(rows.push("simulation overheatingCounter: " + twin.getOverheatingCounter())>0);
        }
        return rows;
    }

    /**
     * The chart data: the simulated samples during a run, otherwise the live ones.
     * @param {string} machine
     * @param {ActivitySample[]} samples
     * @param {SimulatedActivitySample[]} simulatedSamples
     * @param {SimulationService} service
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {TimeSeriesData}
     */
    public async chartInfo(machine: string, samples: Array<ActivitySample>, simulatedSamples: Array<SimulatedActivitySample>, service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<TimeSeriesData> {
        __regObsToDomainObj(service);
        if (!this.simulating(service, __regObsToDomainObj, __regObsToStateVar)){
            return await this.getChartData(machine, samples, __regObsToDomainObj, __regObsToStateVar);
        }
        const key: string = await SimulatedTwinLogic.pattern(machine, simulatedSamples);
        if ((key === /* get */this.simulatedChartKeys.get(machine)) && /* get */this.simulatedCharts.get(machine) != null){
            return /* get */this.simulatedCharts.get(machine);
        }
        const own: Array<SimulatedActivitySample> = (await GemListUtil.toArraySync(await SimulatedTwinLogic.newest(machine, simulatedSamples, Monitoring.SAMPLE_LIMIT)));
        const data: TimeSeriesDataBuilder = new TimeSeriesDataBuilder();
        const series: TimeSeriesBuilder = new TimeSeriesBuilder().identifier(this.seriesId(machine, __regObsToDomainObj, __regObsToStateVar)).color(((v) => { if (v == null) throw new Error('NullPointerException'); return v; })("#00549F")).name(machine == null ? "" : machine);
        for(let i: number = 0; i < /* size */(<number>own.length); i++) {{
            const sample: SimulatedActivitySample = __regObsToDomainObj(/* get */own[i]);
            series.addDatapoints(new TimeSeriesDataPointBuilder().timestamp(sample.getTimestamp()).value(sample.isRunning() ? 1.0 : 0.0));
        };}
        data.addSeries(series);
        /* put */this.simulatedChartKeys.set(machine, key);
        /* put */this.simulatedCharts.set(machine, data);
        return data;
    }

    /**
     * The browser holds copies of the lists, so new samples replace them with fresh lists.
     * @param {ActivitySample} added
     */
    public async notifyActivitySampleAdded(added: ActivitySample) {
        const fresh: Array<ActivitySample> = <any>([]);
        const current: Array<ActivitySample> = (await GemListUtil.toArraySync(await this.getActivitySamples()));
        let known: boolean = false;
        for(let i: number = 0; current != null && i < /* size */(<number>current.length); i++) {{
            /* add */(fresh.push(/* get */current[i])>0);
            if (/* get */current[i].getGemId() === added.getGemId()){
                known = true;
            }
        };}
        if (!known){
            /* add */(fresh.push(added)>0);
        }
        this.setActivitySamples(fresh);
    }

    /**
     * 
     * @param {number} gemId
     */
    public async notifyActivitySampleDeleted(gemId: number) {
        const fresh: Array<ActivitySample> = <any>([]);
        const current: Array<ActivitySample> = (await GemListUtil.toArraySync(await this.getActivitySamples()));
        for(let i: number = 0; current != null && i < /* size */(<number>current.length); i++) {{
            if (/* get */current[i].getGemId() !== gemId){
                /* add */(fresh.push(/* get */current[i])>0);
            }
        };}
        this.setActivitySamples(fresh);
    }

    /**
     * 
     * @param {SimulatedActivitySample} added
     */
    public async notifySimulatedActivitySampleAdded(added: SimulatedActivitySample) {
        this.setSimulatedSamples((await GemListUtil.toArraySync((await SimulatedTwinLogic.withAdded((await GemListUtil.toArraySync((await this.getSimulatedSamples()))), added)))));
    }

    /**
     * 
     * @param {number} gemId
     */
    public async notifySimulatedActivitySampleDeleted(gemId: number) {
        this.setSimulatedSamples((await GemListUtil.toArraySync((await SimulatedTwinLogic.without((await GemListUtil.toArraySync((await this.getSimulatedSamples()))), gemId)))));
    }

    /**
     * The browser holds a copy of the list, so a new package replaces it with a fresh list.
     * @param {SimPackage} added
     */
    public async notifySimPackageAdded(added: SimPackage) {
        this.setSimPackages((await GemListUtil.toArraySync((await PackageTrackingLogic.withAdded((await GemListUtil.toArraySync((await this.getSimPackages()))), added)))));
    }

    /**
     * 
     * @param {number} gemId
     */
    public async notifySimPackageDeleted(gemId: number) {
        this.setSimPackages((await GemListUtil.toArraySync((await PackageTrackingLogic.without((await GemListUtil.toArraySync((await this.getSimPackages()))), gemId)))));
    }

    constructor() {
        super();
        this.charts = <any>(new Map());
        this.chartKeys = <any>(new Map());
        this.simulatedCharts = <any>(new Map());
        this.simulatedChartKeys = <any>(new Map());
    }
}
Monitoring["__class"] = "gui.Monitoring";
Monitoring["__interfaces"] = ["ftdt.FtdtObserver"];





import { PackageTrackingLogic } from './PackageTrackingLogic';


import { SimulatedTwinLogic } from './SimulatedTwinLogic';

