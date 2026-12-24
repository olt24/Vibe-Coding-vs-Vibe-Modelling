/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { SimConfig } from 'dtps/SimConfig';

export class SimConfigBuilder extends SimConfig {
    buildFinished: boolean;

    INTERNAL_deser_mode: boolean;

    realBuilder: SimConfigBuilder;

    public constructor(gemId: number) {
        super();
        this.buildFinished = false;
        this.INTERNAL_deser_mode = false;
        if (this.realBuilder === undefined) { this.realBuilder = null; }
        this.realBuilder = <SimConfigBuilder><unknown>this;
        this.gemId = gemId;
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

    public speedModifier(speedModifier: number): SimConfigBuilder {
        this._speedModifier = speedModifier;
        return this.realBuilder;
    }

    checkSpeedModifierPresent(): boolean {
        if (this._speedModifier == null){
            SimConfigErrorCollector.reportSpeedModifierInvalid(this);
        }
        return this._speedModifier != null;
    }

    public errorChance(errorChance: number): SimConfigBuilder {
        this._errorChance = errorChance;
        return this.realBuilder;
    }

    checkErrorChancePresent(): boolean {
        if (this._errorChance == null){
            SimConfigErrorCollector.reportErrorChanceInvalid(this);
        }
        return this._errorChance != null;
    }

    public nonRecoverableErrorChance(nonRecoverableErrorChance: number): SimConfigBuilder {
        this._nonRecoverableErrorChance = nonRecoverableErrorChance;
        return this.realBuilder;
    }

    checkNonRecoverableErrorChancePresent(): boolean {
        if (this._nonRecoverableErrorChance == null){
            SimConfigErrorCollector.reportNonRecoverableErrorChanceInvalid(this);
        }
        return this._nonRecoverableErrorChance != null;
    }

    public maxRetriesPerPackage(maxRetriesPerPackage: number): SimConfigBuilder {
        this._maxRetriesPerPackage = maxRetriesPerPackage;
        return this.realBuilder;
    }

    checkMaxRetriesPerPackagePresent(): boolean {
        if (this._maxRetriesPerPackage == null){
            SimConfigErrorCollector.reportMaxRetriesPerPackageInvalid(this);
        }
        return this._maxRetriesPerPackage != null;
    }

    public errorRecoveryTimeMs(errorRecoveryTimeMs: number): SimConfigBuilder {
        this._errorRecoveryTimeMs = errorRecoveryTimeMs;
        return this.realBuilder;
    }

    checkErrorRecoveryTimeMsPresent(): boolean {
        if (this._errorRecoveryTimeMs == null){
            SimConfigErrorCollector.reportErrorRecoveryTimeMsInvalid(this);
        }
        return this._errorRecoveryTimeMs != null;
    }

    public randomSeed(randomSeed: number): SimConfigBuilder {
        this._randomSeed = randomSeed;
        return this.realBuilder;
    }

    checkRandomSeedPresent(): boolean {
        if (this._randomSeed == null){
            SimConfigErrorCollector.reportRandomSeedInvalid(this);
        }
        return this._randomSeed != null;
    }

    public redPackagesCount(redPackagesCount: number): SimConfigBuilder {
        this._redPackagesCount = redPackagesCount;
        return this.realBuilder;
    }

    checkRedPackagesCountPresent(): boolean {
        if (this._redPackagesCount == null){
            SimConfigErrorCollector.reportRedPackagesCountInvalid(this);
        }
        return this._redPackagesCount != null;
    }

    public bluePackagesCount(bluePackagesCount: number): SimConfigBuilder {
        this._bluePackagesCount = bluePackagesCount;
        return this.realBuilder;
    }

    checkBluePackagesCountPresent(): boolean {
        if (this._bluePackagesCount == null){
            SimConfigErrorCollector.reportBluePackagesCountInvalid(this);
        }
        return this._bluePackagesCount != null;
    }

    public packageOrder(packageOrder: SimPackageOrder): SimConfigBuilder {
        this._packageOrder = packageOrder;
        return this.realBuilder;
    }

    checkPackageOrderPresent(): boolean {
        if (this._packageOrder == null){
            SimConfigErrorCollector.reportPackageOrderInvalid(this);
        }
        return this._packageOrder != null;
    }

    public verboseLog(verboseLog: boolean): SimConfigBuilder {
        this._verboseLog = verboseLog;
        return this.realBuilder;
    }

    checkVerboseLogPresent(): boolean {
        if (this._verboseLog == null){
            SimConfigErrorCollector.reportVerboseLogInvalid(this);
        }
        return this._verboseLog != null;
    }

    public processName(processName: string): SimConfigBuilder {
        this._processName = processName;
        return this.realBuilder;
    }

    checkProcessNamePresent(): boolean {
        if (this._processName == null){
            SimConfigErrorCollector.reportProcessNameInvalid(this);
        }
        return this._processName != null;
    }

    public async build(): Promise<(SimConfig | null)> {
        if (!this.buildFinished){
            this.buildFinished = true;
            if (!this.isBuildable()){
                return null;
            }
            if (!this.INTERNAL_deser_mode){
                await DtpsManager.addSimConfig(this);
            }
            this.simConfigObservers.forEach((obs) => obs.notifyBuild(this));
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(this);
    }

    public isBuildable(): boolean {
        return ((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)((this.checkSpeedModifierPresent() && this.checkSpeedModifier()), (this.checkErrorChancePresent() && this.checkErrorChance())), (this.checkNonRecoverableErrorChancePresent() && this.checkNonRecoverableErrorChance())), (this.checkMaxRetriesPerPackagePresent() && this.checkMaxRetriesPerPackage())), (this.checkErrorRecoveryTimeMsPresent() && this.checkErrorRecoveryTimeMs())), (this.checkRandomSeedPresent() && this.checkRandomSeed())), (this.checkRedPackagesCountPresent() && this.checkRedPackagesCount())), (this.checkBluePackagesCountPresent() && this.checkBluePackagesCount())), (this.checkPackageOrderPresent() && this.checkPackageOrder())), (this.checkVerboseLogPresent() && this.checkVerboseLog())), (this.checkProcessNamePresent() && this.checkProcessName()));
    }
    public  __className: string = "SimConfig";
}
SimConfigBuilder["__class"] = "dtps.SimConfigBuilder";
SimConfigBuilder["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { DtpsManager } from 'dtps/DtpsManager';


import { SimConfigErrorCollector } from 'dtps/SimConfigErrorCollector';


import { SimPackageOrder } from 'dtps/SimPackageOrder';

