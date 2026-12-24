/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { SimulationService } from 'ftdt/SimulationService';

export class SimulationServiceBuilder extends SimulationService {
    buildFinished: boolean;

    INTERNAL_deser_mode: boolean;

    realBuilder: SimulationServiceBuilder;

    public constructor(gemId: number) {
        super();
        this.buildFinished = false;
        this.INTERNAL_deser_mode = false;
        if (this.realBuilder === undefined) { this.realBuilder = null; }
        this.realBuilder = <SimulationServiceBuilder><unknown>this;
        this.gemId = gemId;
        this.runActive(false);
        this.activeRunId(0);
        this.statusMessage("");
        this.elapsedSimSeconds(0);
        this.totalSimSeconds(0);
        this.expectedPackages(0);
        this.generatedPackages(0);
        this.completedPackages(0);
        this.overheatingEvents(0);
        this.packagesRed(0);
        this.packagesBlue(0);
        this.packagesWhite(0);
        this.averageLeadTimeSeconds(0.0);
        this.realThroughput(0.0);
        this.lastEndedRunId(0);
    }

    public isBuildFinished(): boolean {
        return this.buildFinished;
    }

    public setBuildFinished(buildFinished: boolean) {
        this.buildFinished = buildFinished;
    }

    public isINTERNAL_deser_mode(): boolean {
        return this.INTERNAL_deser_mode;
    }

    public setINTERNAL_deser_mode(INTERNAL_deser_mode: boolean) {
        this.INTERNAL_deser_mode = INTERNAL_deser_mode;
    }

    public runActive(runActive: boolean): SimulationServiceBuilder {
        this._runActive = runActive;
        return this.realBuilder;
    }

    checkRunActivePresent(): boolean {
        if (this._runActive == null){
            SimulationServiceErrorCollector.reportRunActiveInvalid(this);
        }
        return this._runActive != null;
    }

    public activeRunId(activeRunId: number): SimulationServiceBuilder {
        this._activeRunId = activeRunId;
        return this.realBuilder;
    }

    checkActiveRunIdPresent(): boolean {
        if (this._activeRunId == null){
            SimulationServiceErrorCollector.reportActiveRunIdInvalid(this);
        }
        return this._activeRunId != null;
    }

    public statusMessage(statusMessage: string): SimulationServiceBuilder {
        this._statusMessage = statusMessage;
        return this.realBuilder;
    }

    checkStatusMessagePresent(): boolean {
        if (this._statusMessage == null){
            SimulationServiceErrorCollector.reportStatusMessageInvalid(this);
        }
        return this._statusMessage != null;
    }

    public elapsedSimSeconds(elapsedSimSeconds: number): SimulationServiceBuilder {
        this._elapsedSimSeconds = elapsedSimSeconds;
        return this.realBuilder;
    }

    checkElapsedSimSecondsPresent(): boolean {
        if (this._elapsedSimSeconds == null){
            SimulationServiceErrorCollector.reportElapsedSimSecondsInvalid(this);
        }
        return this._elapsedSimSeconds != null;
    }

    public totalSimSeconds(totalSimSeconds: number): SimulationServiceBuilder {
        this._totalSimSeconds = totalSimSeconds;
        return this.realBuilder;
    }

    checkTotalSimSecondsPresent(): boolean {
        if (this._totalSimSeconds == null){
            SimulationServiceErrorCollector.reportTotalSimSecondsInvalid(this);
        }
        return this._totalSimSeconds != null;
    }

    public expectedPackages(expectedPackages: number): SimulationServiceBuilder {
        this._expectedPackages = expectedPackages;
        return this.realBuilder;
    }

    checkExpectedPackagesPresent(): boolean {
        if (this._expectedPackages == null){
            SimulationServiceErrorCollector.reportExpectedPackagesInvalid(this);
        }
        return this._expectedPackages != null;
    }

    public generatedPackages(generatedPackages: number): SimulationServiceBuilder {
        this._generatedPackages = generatedPackages;
        return this.realBuilder;
    }

    checkGeneratedPackagesPresent(): boolean {
        if (this._generatedPackages == null){
            SimulationServiceErrorCollector.reportGeneratedPackagesInvalid(this);
        }
        return this._generatedPackages != null;
    }

    public completedPackages(completedPackages: number): SimulationServiceBuilder {
        this._completedPackages = completedPackages;
        return this.realBuilder;
    }

    checkCompletedPackagesPresent(): boolean {
        if (this._completedPackages == null){
            SimulationServiceErrorCollector.reportCompletedPackagesInvalid(this);
        }
        return this._completedPackages != null;
    }

    public overheatingEvents(overheatingEvents: number): SimulationServiceBuilder {
        this._overheatingEvents = overheatingEvents;
        return this.realBuilder;
    }

    checkOverheatingEventsPresent(): boolean {
        if (this._overheatingEvents == null){
            SimulationServiceErrorCollector.reportOverheatingEventsInvalid(this);
        }
        return this._overheatingEvents != null;
    }

    public packagesRed(packagesRed: number): SimulationServiceBuilder {
        this._packagesRed = packagesRed;
        return this.realBuilder;
    }

    checkPackagesRedPresent(): boolean {
        if (this._packagesRed == null){
            SimulationServiceErrorCollector.reportPackagesRedInvalid(this);
        }
        return this._packagesRed != null;
    }

    public packagesBlue(packagesBlue: number): SimulationServiceBuilder {
        this._packagesBlue = packagesBlue;
        return this.realBuilder;
    }

    checkPackagesBluePresent(): boolean {
        if (this._packagesBlue == null){
            SimulationServiceErrorCollector.reportPackagesBlueInvalid(this);
        }
        return this._packagesBlue != null;
    }

    public packagesWhite(packagesWhite: number): SimulationServiceBuilder {
        this._packagesWhite = packagesWhite;
        return this.realBuilder;
    }

    checkPackagesWhitePresent(): boolean {
        if (this._packagesWhite == null){
            SimulationServiceErrorCollector.reportPackagesWhiteInvalid(this);
        }
        return this._packagesWhite != null;
    }

    public averageLeadTimeSeconds(averageLeadTimeSeconds: number): SimulationServiceBuilder {
        this._averageLeadTimeSeconds = averageLeadTimeSeconds;
        return this.realBuilder;
    }

    checkAverageLeadTimeSecondsPresent(): boolean {
        if (this._averageLeadTimeSeconds == null){
            SimulationServiceErrorCollector.reportAverageLeadTimeSecondsInvalid(this);
        }
        return this._averageLeadTimeSeconds != null;
    }

    public realThroughput(realThroughput: number): SimulationServiceBuilder {
        this._realThroughput = realThroughput;
        return this.realBuilder;
    }

    checkRealThroughputPresent(): boolean {
        if (this._realThroughput == null){
            SimulationServiceErrorCollector.reportRealThroughputInvalid(this);
        }
        return this._realThroughput != null;
    }

    public lastEndedRunId(lastEndedRunId: number): SimulationServiceBuilder {
        this._lastEndedRunId = lastEndedRunId;
        return this.realBuilder;
    }

    checkLastEndedRunIdPresent(): boolean {
        if (this._lastEndedRunId == null){
            SimulationServiceErrorCollector.reportLastEndedRunIdInvalid(this);
        }
        return this._lastEndedRunId != null;
    }

    public async build(): Promise<(SimulationService | null)> {
        if (!this.buildFinished){
            this.buildFinished = true;
            if (!this.isBuildable()){
                return null;
            }
            if (!this.INTERNAL_deser_mode){
            }
            this.simulationServiceObservers.forEach((obs) => obs.notifyBuild(this));
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(this);
    }

    public isBuildable(): boolean {
        return ((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)((this.checkRunActivePresent() && this.checkRunActive()), (this.checkActiveRunIdPresent() && this.checkActiveRunId())), (this.checkStatusMessagePresent() && this.checkStatusMessage())), (this.checkElapsedSimSecondsPresent() && this.checkElapsedSimSeconds())), (this.checkTotalSimSecondsPresent() && this.checkTotalSimSeconds())), (this.checkExpectedPackagesPresent() && this.checkExpectedPackages())), (this.checkGeneratedPackagesPresent() && this.checkGeneratedPackages())), (this.checkCompletedPackagesPresent() && this.checkCompletedPackages())), (this.checkOverheatingEventsPresent() && this.checkOverheatingEvents())), (this.checkPackagesRedPresent() && this.checkPackagesRed())), (this.checkPackagesBluePresent() && this.checkPackagesBlue())), (this.checkPackagesWhitePresent() && this.checkPackagesWhite())), (this.checkAverageLeadTimeSecondsPresent() && this.checkAverageLeadTimeSeconds())), (this.checkRealThroughputPresent() && this.checkRealThroughput())), (this.checkLastEndedRunIdPresent() && this.checkLastEndedRunId()));
    }
    public  __className: string = "SimulationService";
}
SimulationServiceBuilder["__class"] = "ftdt.SimulationServiceBuilder";
SimulationServiceBuilder["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { SimulationServiceErrorCollector } from 'ftdt/SimulationServiceErrorCollector';

