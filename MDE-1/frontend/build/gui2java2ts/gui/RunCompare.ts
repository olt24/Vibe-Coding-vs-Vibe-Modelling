/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { FtdtManager } from 'ftdt/FtdtManager';
import { SimulationRun } from 'ftdt/SimulationRun';
import { Component } from '@angular/core';
import { RunCompareTOP } from './RunCompareTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { RunCompareComponent, config } from 'gui/RunCompareComponent';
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
 * The comparison of the three most recent runs (SRS ANA-2, PER-5). The page asks the manager for
 * the filtered run list {@code newest:3}, which the backend answers with the three runs with the
 * highest ids, so it never loads all runs; the window is cut and ordered here as well because
 * another manager (the test mock) may answer with more.
 * @class
 * @extends RunCompareTOP
 */
export class RunCompare extends RunCompareComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.RunCompare" + this.uniqueIdentifier);
    }

    /**
     * How many runs are compared.
     */
    static COMPARED: number = 3;

    /**
     * Loads the runs before the generated initialisation, which would load every run.
     */
    public async init() {
        const asked: Array<SimulationRun> = <any>((await GemListUtil.toArraySync(await FtdtManager.getFilteredSimulationRunList(RunListLogic.NEWEST_FILTER + RunCompare.COMPARED))).slice(0));
        const window: Array<SimulationRun> = (await GemListUtil.toArraySync(await this.newestFirst(asked)));
        while((/* size */(<number>window.length) > RunCompare.COMPARED)) {{
            /* remove */window.splice(/* size */(<number>window.length) - 1, 1)[0];
        }};
        this.setRuns(window);
        await super.init();
    }

    /**
     * A run that was just stored replaces the oldest of the compared runs.
     * @param {SimulationRun} added
     */
    public async notifySimulationRunAdded(added: SimulationRun) {
        const fresh: Array<SimulationRun> = <any>([]);
        const current: Array<SimulationRun> = (await GemListUtil.toArraySync(await this.getRuns()));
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
        const window: Array<SimulationRun> = (await GemListUtil.toArraySync(await this.newestFirst(fresh)));
        while((/* size */(<number>window.length) > RunCompare.COMPARED)) {{
            /* remove */window.splice(/* size */(<number>window.length) - 1, 1)[0];
        }};
        this.setRuns(window);
    }

    /**
     * The runs by descending id, newest first.
     * @param {SimulationRun[]} runs
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {SimulationRun[]}
     */
    public async newestFirst(runs: Array<SimulationRun>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimulationRun>> {
        const sorted: Array<SimulationRun> = <any>([]);
        for(let i: number = 0; runs != null && i < /* size */(<number>runs.length); i++) {{
            const run: SimulationRun = __regObsToDomainObj(/* get */runs[i]);
            let at: number = /* size */(<number>sorted.length);
            while((at > 0 && __regObsToDomainObj(/* get */sorted[at - 1]).getGemId() < run.getGemId())) {{
                at--;
            }};
            /* add */sorted.splice(at, 0, run);
        };}
        return sorted;
    }

    /**
     * 
     * @param {SimulationRun[]} runs
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isCompareEmpty(runs: Array<SimulationRun>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return runs == null || /* isEmpty */(runs.length == 0);
    }

    /**
     * The names of the compared values, one per line of a run column.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     */
    public async rowLabels(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        const labels: Array<string> = <any>([]);
        /* add */(labels.push("Run")>0);
        /* add */(labels.push("Started")>0);
        /* add */(labels.push("Real duration")>0);
        /* add */(labels.push("Packages per hour")>0);
        /* add */(labels.push("Total energy (Wh)")>0);
        /* add */(labels.push("Expected packages")>0);
        /* add */(labels.push("Generated packages")>0);
        /* add */(labels.push("Difference")>0);
        return labels;
    }

    /**
     * The values of a run in the order of {@link #rowLabels()}.
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     */
    public async compareLines(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        __regObsToDomainObj(run);
        const lines: Array<string> = <any>([]);
        /* add */(lines.push(run.getName())>0);
        const t: Date = run.getTimeCreated();
        /* add */(lines.push(t == null ? "-" : RunListLogic.startText(/* getYear */new Date(t)
.getUTCFullYear()
, /* getMonthValue */(
new Date(t)
.getUTCMonth() + 1)
, /* getDayOfMonth */new Date(t)
.getUTCDate()
, /* getHour */new Date(t)
.getUTCHours()
, /* getMinute */new Date(t)
.getUTCMinutes()
, /* getSecond */new Date(t)
.getUTCSeconds()
))>0);
        /* add */(lines.push(run.isRunning() ? "running" : RunListLogic.formatDuration(run.getDuration()))>0);
        /* add */(lines.push(RunListLogic.decimals(run.getRealThroughput(), 1))>0);
        /* add */(lines.push(RunListLogic.decimals(run.getTotalEnergy(), 2))>0);
        /* add */(lines.push("" + run.getExpectedPackages())>0);
        /* add */(lines.push("" + run.getGeneratedPackages())>0);
        /* add */(lines.push(RunListLogic.differenceText(run.getExpectedPackages(), run.getGeneratedPackages()))>0);
        return lines;
    }

    constructor() {
        super();
    }
}
RunCompare["__class"] = "gui.RunCompare";
RunCompare["__interfaces"] = ["ftdt.FtdtObserver"];





import { RunListLogic } from './RunListLogic';

