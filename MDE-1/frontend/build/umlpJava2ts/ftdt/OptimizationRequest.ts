/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { ValidationError } from '@umlp/input';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemList } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class OptimizationRequest implements GemIdentifiable, GemBuildable {
    gemId: number;

    optimizationRequestObservers: IUMLPList<OptimizationRequestObserver>;

    _suggestions: GemList<Suggestion>;

    _runId: number;

    _fixG: boolean;

    _fixMSortingLine01: boolean;

    _fixMVacuumGripper02: boolean;

    _fixMConveyorBelt01: boolean;

    _fixMVacuumGripper01: boolean;

    _fixMMultiProcessing01: boolean;

    _fixMHighBay01: boolean;

    constructor() {
        this.gemId = -32;
        this.optimizationRequestObservers = <any>(new UMLPArrayList());
        if (this._suggestions === undefined) { this._suggestions = null; }
        if (this._runId === undefined) { this._runId = null; }
        this._fixG = false;
        this._fixMSortingLine01 = false;
        this._fixMVacuumGripper02 = false;
        this._fixMConveyorBelt01 = false;
        this._fixMVacuumGripper01 = false;
        this._fixMMultiProcessing01 = false;
        this._fixMHighBay01 = false;
    }

    public getGemId(): number {
        return this.gemId;
    }

    public async addObserver(o: OptimizationRequestObserver) {
        Log.debug("Adding observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on OptimizationRequest with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.optimizationRequestObservers.add(o);
    }

    public async removeObserver(o: OptimizationRequestObserver) {
        Log.debug("Removing observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on OptimizationRequest with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.optimizationRequestObservers.removeElement(o);
    }

    public async containsObserver(o: OptimizationRequestObserver): Promise<boolean> {
        return await this.optimizationRequestObservers.contains(o);
    }

    public equals(o: any): boolean {
        if (o != null && o instanceof <any>OptimizationRequest){
            const optimizationRequest: OptimizationRequest = <OptimizationRequest>o;
            return (this.getGemId() === optimizationRequest.getGemId()) && (this._runId === optimizationRequest.getRunId()) && this._fixG === optimizationRequest.isFixG() && this._fixMSortingLine01 === optimizationRequest.isFixMSortingLine01() && this._fixMVacuumGripper02 === optimizationRequest.isFixMVacuumGripper02() && this._fixMConveyorBelt01 === optimizationRequest.isFixMConveyorBelt01() && this._fixMVacuumGripper01 === optimizationRequest.isFixMVacuumGripper01() && this._fixMMultiProcessing01 === optimizationRequest.isFixMMultiProcessing01() && this._fixMHighBay01 === optimizationRequest.isFixMHighBay01() && true;
        }
        return false;
    }

    public async build(): Promise<any> {
        return null;
    }

    public getRunId(): number {
        return this._runId;
    }

    public async setRunId$java_lang_Long(_runId: number) {
        await this.setRunId$java_lang_Long$umlp_backendrte_common_NotificationScope(_runId, NotificationScope.ALL);
    }

    public async setRunId$java_lang_Long$umlp_backendrte_common_NotificationScope(_runId: number, scope: NotificationScope) {
        const oldValue: number = this._runId;
        this._runId = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_runId));
        this.setRunIdPresent(true);
        this.checkRunId();
        this.optimizationRequestObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetRunId(<OptimizationRequest><unknown>this, oldValue, _runId, scope)
        })(oldValue));
    }

    public async setRunId(_runId?: any, scope?: any) {
        if (((typeof _runId === 'number') || _runId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setRunId$java_lang_Long$umlp_backendrte_common_NotificationScope(_runId, scope);
        } else if (((typeof _runId === 'number') || _runId === null) && scope === undefined) {
            return <any>await this.setRunId$java_lang_Long(_runId);
        } else throw new Error('invalid overload');
    }

    public setRunIdPresent(val: boolean) {
    }

    public isFixG(): boolean {
        return this._fixG;
    }

    public async setFixG$java_lang_Boolean(_fixG: boolean) {
        await this.setFixG$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_fixG, NotificationScope.ALL);
    }

    public async setFixG$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_fixG: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._fixG;
        this._fixG = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_fixG));
        this.setFixGPresent(true);
        this.checkFixG();
        this.optimizationRequestObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetFixG(<OptimizationRequest><unknown>this, oldValue, _fixG, scope)
        })(oldValue));
    }

    public async setFixG(_fixG?: any, scope?: any) {
        if (((typeof _fixG === 'boolean') || _fixG === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setFixG$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_fixG, scope);
        } else if (((typeof _fixG === 'boolean') || _fixG === null) && scope === undefined) {
            return <any>await this.setFixG$java_lang_Boolean(_fixG);
        } else throw new Error('invalid overload');
    }

    public setFixGPresent(val: boolean) {
    }

    public isFixMSortingLine01(): boolean {
        return this._fixMSortingLine01;
    }

    public async setFixMSortingLine01$java_lang_Boolean(_fixMSortingLine01: boolean) {
        await this.setFixMSortingLine01$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_fixMSortingLine01, NotificationScope.ALL);
    }

    public async setFixMSortingLine01$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_fixMSortingLine01: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._fixMSortingLine01;
        this._fixMSortingLine01 = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_fixMSortingLine01));
        this.setFixMSortingLine01Present(true);
        this.checkFixMSortingLine01();
        this.optimizationRequestObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetFixMSortingLine01(<OptimizationRequest><unknown>this, oldValue, _fixMSortingLine01, scope)
        })(oldValue));
    }

    public async setFixMSortingLine01(_fixMSortingLine01?: any, scope?: any) {
        if (((typeof _fixMSortingLine01 === 'boolean') || _fixMSortingLine01 === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setFixMSortingLine01$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_fixMSortingLine01, scope);
        } else if (((typeof _fixMSortingLine01 === 'boolean') || _fixMSortingLine01 === null) && scope === undefined) {
            return <any>await this.setFixMSortingLine01$java_lang_Boolean(_fixMSortingLine01);
        } else throw new Error('invalid overload');
    }

    public setFixMSortingLine01Present(val: boolean) {
    }

    public isFixMVacuumGripper02(): boolean {
        return this._fixMVacuumGripper02;
    }

    public async setFixMVacuumGripper02$java_lang_Boolean(_fixMVacuumGripper02: boolean) {
        await this.setFixMVacuumGripper02$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_fixMVacuumGripper02, NotificationScope.ALL);
    }

    public async setFixMVacuumGripper02$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_fixMVacuumGripper02: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._fixMVacuumGripper02;
        this._fixMVacuumGripper02 = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_fixMVacuumGripper02));
        this.setFixMVacuumGripper02Present(true);
        this.checkFixMVacuumGripper02();
        this.optimizationRequestObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetFixMVacuumGripper02(<OptimizationRequest><unknown>this, oldValue, _fixMVacuumGripper02, scope)
        })(oldValue));
    }

    public async setFixMVacuumGripper02(_fixMVacuumGripper02?: any, scope?: any) {
        if (((typeof _fixMVacuumGripper02 === 'boolean') || _fixMVacuumGripper02 === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setFixMVacuumGripper02$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_fixMVacuumGripper02, scope);
        } else if (((typeof _fixMVacuumGripper02 === 'boolean') || _fixMVacuumGripper02 === null) && scope === undefined) {
            return <any>await this.setFixMVacuumGripper02$java_lang_Boolean(_fixMVacuumGripper02);
        } else throw new Error('invalid overload');
    }

    public setFixMVacuumGripper02Present(val: boolean) {
    }

    public isFixMConveyorBelt01(): boolean {
        return this._fixMConveyorBelt01;
    }

    public async setFixMConveyorBelt01$java_lang_Boolean(_fixMConveyorBelt01: boolean) {
        await this.setFixMConveyorBelt01$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_fixMConveyorBelt01, NotificationScope.ALL);
    }

    public async setFixMConveyorBelt01$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_fixMConveyorBelt01: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._fixMConveyorBelt01;
        this._fixMConveyorBelt01 = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_fixMConveyorBelt01));
        this.setFixMConveyorBelt01Present(true);
        this.checkFixMConveyorBelt01();
        this.optimizationRequestObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetFixMConveyorBelt01(<OptimizationRequest><unknown>this, oldValue, _fixMConveyorBelt01, scope)
        })(oldValue));
    }

    public async setFixMConveyorBelt01(_fixMConveyorBelt01?: any, scope?: any) {
        if (((typeof _fixMConveyorBelt01 === 'boolean') || _fixMConveyorBelt01 === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setFixMConveyorBelt01$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_fixMConveyorBelt01, scope);
        } else if (((typeof _fixMConveyorBelt01 === 'boolean') || _fixMConveyorBelt01 === null) && scope === undefined) {
            return <any>await this.setFixMConveyorBelt01$java_lang_Boolean(_fixMConveyorBelt01);
        } else throw new Error('invalid overload');
    }

    public setFixMConveyorBelt01Present(val: boolean) {
    }

    public isFixMVacuumGripper01(): boolean {
        return this._fixMVacuumGripper01;
    }

    public async setFixMVacuumGripper01$java_lang_Boolean(_fixMVacuumGripper01: boolean) {
        await this.setFixMVacuumGripper01$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_fixMVacuumGripper01, NotificationScope.ALL);
    }

    public async setFixMVacuumGripper01$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_fixMVacuumGripper01: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._fixMVacuumGripper01;
        this._fixMVacuumGripper01 = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_fixMVacuumGripper01));
        this.setFixMVacuumGripper01Present(true);
        this.checkFixMVacuumGripper01();
        this.optimizationRequestObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetFixMVacuumGripper01(<OptimizationRequest><unknown>this, oldValue, _fixMVacuumGripper01, scope)
        })(oldValue));
    }

    public async setFixMVacuumGripper01(_fixMVacuumGripper01?: any, scope?: any) {
        if (((typeof _fixMVacuumGripper01 === 'boolean') || _fixMVacuumGripper01 === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setFixMVacuumGripper01$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_fixMVacuumGripper01, scope);
        } else if (((typeof _fixMVacuumGripper01 === 'boolean') || _fixMVacuumGripper01 === null) && scope === undefined) {
            return <any>await this.setFixMVacuumGripper01$java_lang_Boolean(_fixMVacuumGripper01);
        } else throw new Error('invalid overload');
    }

    public setFixMVacuumGripper01Present(val: boolean) {
    }

    public isFixMMultiProcessing01(): boolean {
        return this._fixMMultiProcessing01;
    }

    public async setFixMMultiProcessing01$java_lang_Boolean(_fixMMultiProcessing01: boolean) {
        await this.setFixMMultiProcessing01$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_fixMMultiProcessing01, NotificationScope.ALL);
    }

    public async setFixMMultiProcessing01$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_fixMMultiProcessing01: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._fixMMultiProcessing01;
        this._fixMMultiProcessing01 = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_fixMMultiProcessing01));
        this.setFixMMultiProcessing01Present(true);
        this.checkFixMMultiProcessing01();
        this.optimizationRequestObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetFixMMultiProcessing01(<OptimizationRequest><unknown>this, oldValue, _fixMMultiProcessing01, scope)
        })(oldValue));
    }

    public async setFixMMultiProcessing01(_fixMMultiProcessing01?: any, scope?: any) {
        if (((typeof _fixMMultiProcessing01 === 'boolean') || _fixMMultiProcessing01 === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setFixMMultiProcessing01$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_fixMMultiProcessing01, scope);
        } else if (((typeof _fixMMultiProcessing01 === 'boolean') || _fixMMultiProcessing01 === null) && scope === undefined) {
            return <any>await this.setFixMMultiProcessing01$java_lang_Boolean(_fixMMultiProcessing01);
        } else throw new Error('invalid overload');
    }

    public setFixMMultiProcessing01Present(val: boolean) {
    }

    public isFixMHighBay01(): boolean {
        return this._fixMHighBay01;
    }

    public async setFixMHighBay01$java_lang_Boolean(_fixMHighBay01: boolean) {
        await this.setFixMHighBay01$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_fixMHighBay01, NotificationScope.ALL);
    }

    public async setFixMHighBay01$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_fixMHighBay01: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._fixMHighBay01;
        this._fixMHighBay01 = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_fixMHighBay01));
        this.setFixMHighBay01Present(true);
        this.checkFixMHighBay01();
        this.optimizationRequestObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetFixMHighBay01(<OptimizationRequest><unknown>this, oldValue, _fixMHighBay01, scope)
        })(oldValue));
    }

    public async setFixMHighBay01(_fixMHighBay01?: any, scope?: any) {
        if (((typeof _fixMHighBay01 === 'boolean') || _fixMHighBay01 === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setFixMHighBay01$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_fixMHighBay01, scope);
        } else if (((typeof _fixMHighBay01 === 'boolean') || _fixMHighBay01 === null) && scope === undefined) {
            return <any>await this.setFixMHighBay01$java_lang_Boolean(_fixMHighBay01);
        } else throw new Error('invalid overload');
    }

    public setFixMHighBay01Present(val: boolean) {
    }

    checkRunId(): boolean {
        let res: boolean = true;
        if (this._runId == null){
            res = false;
            OptimizationRequestErrorCollector.reportRunIdInvalid(<OptimizationRequest><unknown>this);
        }
        return res;
    }

    checkFixG(): boolean {
        let res: boolean = true;
        if (this._fixG == null){
            res = false;
            OptimizationRequestErrorCollector.reportFixGInvalid(<OptimizationRequest><unknown>this);
        }
        return res;
    }

    checkFixMSortingLine01(): boolean {
        let res: boolean = true;
        if (this._fixMSortingLine01 == null){
            res = false;
            OptimizationRequestErrorCollector.reportFixMSortingLine01Invalid(<OptimizationRequest><unknown>this);
        }
        return res;
    }

    checkFixMVacuumGripper02(): boolean {
        let res: boolean = true;
        if (this._fixMVacuumGripper02 == null){
            res = false;
            OptimizationRequestErrorCollector.reportFixMVacuumGripper02Invalid(<OptimizationRequest><unknown>this);
        }
        return res;
    }

    checkFixMConveyorBelt01(): boolean {
        let res: boolean = true;
        if (this._fixMConveyorBelt01 == null){
            res = false;
            OptimizationRequestErrorCollector.reportFixMConveyorBelt01Invalid(<OptimizationRequest><unknown>this);
        }
        return res;
    }

    checkFixMVacuumGripper01(): boolean {
        let res: boolean = true;
        if (this._fixMVacuumGripper01 == null){
            res = false;
            OptimizationRequestErrorCollector.reportFixMVacuumGripper01Invalid(<OptimizationRequest><unknown>this);
        }
        return res;
    }

    checkFixMMultiProcessing01(): boolean {
        let res: boolean = true;
        if (this._fixMMultiProcessing01 == null){
            res = false;
            OptimizationRequestErrorCollector.reportFixMMultiProcessing01Invalid(<OptimizationRequest><unknown>this);
        }
        return res;
    }

    checkFixMHighBay01(): boolean {
        let res: boolean = true;
        if (this._fixMHighBay01 == null){
            res = false;
            OptimizationRequestErrorCollector.reportFixMHighBay01Invalid(<OptimizationRequest><unknown>this);
        }
        return res;
    }

    checkSuggestions(): boolean {
        let res: boolean = true;
        if (this._internal_getSuggestionsGemList() == null){
            res = false;
            OptimizationRequestErrorCollector.reportSuggestionsInvalid(<OptimizationRequest><unknown>this);
        }
        return res;
    }

    public async containsSuggestions(o: Suggestion): Promise<boolean> {
        return await this._internal_getSuggestionsGemList().contains(o.getGemId());
    }

    public async containsAllSuggestions(o: Array<Suggestion>): Promise<boolean> {
        return await this._internal_getSuggestionsGemList().containsAll(o);
    }

    public iteratorSuggestions(): any {
        return /* unmodifiableList */new UMLPArrayList(this._internal_getSuggestionsGemList()).listIterator();
    }

    public sizeSuggestionss(): number {
        return this._internal_getSuggestionsGemList().size();
    }

    public getSuggestionsList(): IUMLPList<Suggestion> {
        return this._internal_getSuggestionsGemList();
    }

    public subListSuggestions(startIdxIncl: number, endIdxExcl: number): IUMLPList<Suggestion> {
        return /* unmodifiableList */new UMLPArrayList(this._internal_getSuggestionsGemList()).subList(startIdxIncl, endIdxExcl);
    }

    public async getSuggestions(index: number): Promise<Suggestion> {
        return await this._internal_getSuggestionsGemList().get(index);
    }

    public _internal_getSuggestionsGemList(): GemList<Suggestion> {
        return this._suggestions;
    }

    public async addSuggestions$ftdt_Suggestion$umlp_backendrte_common_NotificationScope(o: Suggestion, scope: NotificationScope) {
        await this.addSuggestions$int$ftdt_Suggestion$umlp_backendrte_common_NotificationScope(this._suggestions.size(), o, scope);
    }

    public async addSuggestions$int$ftdt_Suggestion$umlp_backendrte_common_NotificationScope(index: number, o: Suggestion, scope: NotificationScope) {
        if (o == null){
            throw Object.defineProperty(new Error("Null argument not allowed here"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.IllegalArgumentException','java.lang.Exception'] });
        }
        if (!await this._suggestions.contains(o.getGemId())){
            await this._internal_addSuggestions$int$java_util_List$umlp_backendrte_common_NotificationScope(index, /* singletonList */new UMLPArrayList([o.getGemId()]), scope);
        }
    }

    public async addSuggestions(index?: any, o?: any, scope?: any) {
        if (((typeof index === 'number') || index === null) && ((o != null && o instanceof <any>Suggestion) || o === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.addSuggestions$int$ftdt_Suggestion$umlp_backendrte_common_NotificationScope(index, o, scope);
        } else if (((index != null && index instanceof <any>Suggestion) || index === null) && ((typeof o === 'number') || o === null) && scope === undefined) {
            return <any>await this.addSuggestions$ftdt_Suggestion$umlp_backendrte_common_NotificationScope(index, o);
        } else if (((typeof index === 'number') || index === null) && ((o != null && o instanceof <any>Suggestion) || o === null) && scope === undefined) {
            return <any>await this.addSuggestions$int$ftdt_Suggestion(index, o);
        } else if (((index != null && index instanceof <any>Suggestion) || index === null) && o === undefined && scope === undefined) {
            return <any>await this.addSuggestions$ftdt_Suggestion(index);
        } else throw new Error('invalid overload');
    }

    public async addAllSuggestionss$java_util_Collection$umlp_backendrte_common_NotificationScope(l: Array<Suggestion>, scope: NotificationScope) {
        if (l == null){
            throw Object.defineProperty(new Error("Null argument not allowed here"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.IllegalArgumentException','java.lang.Exception'] });
        }
        for(let index = 0; index < l.length; index++) {
            let o = l[index];
            {
                await this.addSuggestions$ftdt_Suggestion$umlp_backendrte_common_NotificationScope(o, scope);
            }
        }
    }

    public async addAllSuggestionss$int$java_util_List$umlp_backendrte_common_NotificationScope(idx: number, l: IUMLPList<Suggestion>, scope: NotificationScope) {
        if (idx < 0){
            throw Object.defineProperty(new Error("idx must be 0 or higher"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.IllegalStateException','java.lang.Object','java.lang.RuntimeException','java.lang.Exception'] });
        }
        if (idx > this._suggestions.size()){
            throw Object.defineProperty(new Error("idx must be at most owns.size"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.IllegalStateException','java.lang.Object','java.lang.RuntimeException','java.lang.Exception'] });
        }
        const list: IUMLPList<number> = <any>(new UMLPArrayList());
        for await(let s of (await l)) {
                        {
                const id: number = s.getGemId();
                await list.add(id);
            }
        }
        await this._internal_addSuggestions$int$java_util_List$umlp_backendrte_common_NotificationScope(idx, list, scope);
    }

    public async addAllSuggestionss(idx?: any, l?: any, scope?: any) {
        if (((typeof idx === 'number') || idx === null) && (((l != null && (l instanceof UMLPArrayList || l instanceof GemList || l instanceof Array))) || l === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.addAllSuggestionss$int$java_util_List$umlp_backendrte_common_NotificationScope(idx, l, scope);
        } else if (((idx != null && (idx instanceof Array)) || idx === null) && ((typeof l === 'number') || l === null) && scope === undefined) {
            return <any>await this.addAllSuggestionss$java_util_Collection$umlp_backendrte_common_NotificationScope(idx, l);
        } else if (((typeof idx === 'number') || idx === null) && (((l != null && (l instanceof UMLPArrayList || l instanceof GemList || l instanceof Array))) || l === null) && scope === undefined) {
            return <any>await this.addAllSuggestionss$int$java_util_List(idx, l);
        } else if (((idx != null && (idx instanceof Array)) || idx === null) && l === undefined && scope === undefined) {
            return <any>await this.addAllSuggestionss$java_util_Collection(idx);
        } else throw new Error('invalid overload');
    }

    public async _internal_addSuggestions$int$java_util_List$umlp_backendrte_common_NotificationScope(idx: number, gemIDs: IUMLPList<number>, scope: NotificationScope) {
        if (idx < 0){
            throw Object.defineProperty(new Error("idx must be 0 or higher"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.IllegalStateException','java.lang.Object','java.lang.RuntimeException','java.lang.Exception'] });
        }
        if (idx > this._suggestions.size()){
            throw Object.defineProperty(new Error("idx must be at most suggestions.size"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.IllegalStateException','java.lang.Object','java.lang.RuntimeException','java.lang.Exception'] });
        }
        await this._suggestions._internal_add(idx, gemIDs);
        let currentIdx: number = idx;
        for await(let gemID of (await gemIDs)) {
                        {
                this.checkSuggestions();
                for await(let obs of (await this.optimizationRequestObservers)) {
                                        {
                        await obs.maybeNotifyAddSuggestions(<OptimizationRequest><unknown>this, gemID, currentIdx, scope);
                    }
                }
                currentIdx++;
            }
        }
    }

    public async _internal_addSuggestions(idx?: any, gemIDs?: any, scope?: any) {
        if (((typeof idx === 'number') || idx === null) && (((gemIDs != null && (gemIDs instanceof UMLPArrayList || gemIDs instanceof GemList || gemIDs instanceof Array))) || gemIDs === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._internal_addSuggestions$int$java_util_List$umlp_backendrte_common_NotificationScope(idx, gemIDs, scope);
        } else if (((typeof idx === 'number') || idx === null) && (((gemIDs != null && (gemIDs instanceof UMLPArrayList || gemIDs instanceof GemList || gemIDs instanceof Array))) || gemIDs === null) && scope === undefined) {
            return <any>await this._internal_addSuggestions$int$java_util_List(idx, gemIDs);
        } else throw new Error('invalid overload');
    }

    public async INTERNAL_addSuggestionsId$int$long$umlp_backendrte_common_NotificationScope(idx: number, gemID: number, scope: NotificationScope) {
        await this._suggestions._internal_add(idx, /* asList */new UMLPArrayList([gemID]));
        this.optimizationRequestObservers.forEach(async (obs) => await obs.maybeNotifyAddSuggestions(<OptimizationRequest><unknown>this, gemID, idx, scope));
    }

    public async INTERNAL_addSuggestionsId(idx?: any, gemID?: any, scope?: any) {
        if (((typeof idx === 'number') || idx === null) && ((typeof gemID === 'number') || gemID === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.INTERNAL_addSuggestionsId$int$long$umlp_backendrte_common_NotificationScope(idx, gemID, scope);
        } else if (((typeof idx === 'number') || idx === null) && ((typeof gemID === 'number') || gemID === null) && scope === undefined) {
            return <any>await this.INTERNAL_addSuggestionsId$int$long(idx, gemID);
        } else throw new Error('invalid overload');
    }

    public async _internal_setSuggestions$int$long$umlp_backendrte_common_NotificationScope(idx: number, gemID: number, scope: NotificationScope) {
        if (idx < 0){
            throw Object.defineProperty(new Error("idx must be 0 or higher"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.IllegalStateException','java.lang.Object','java.lang.RuntimeException','java.lang.Exception'] });
        }
        if (idx > this._suggestions.size()){
            throw Object.defineProperty(new Error("idx must be at most suggestions.size"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.IllegalStateException','java.lang.Object','java.lang.RuntimeException','java.lang.Exception'] });
        }
        let oldValue: number;
        if (this._suggestions.size() > idx){
            oldValue = await this._suggestions.getID(idx);
        } else {
            oldValue = -1;
        }
        if (oldValue === gemID){
            return;
        }
        this._suggestions._internal_set(idx, gemID);
        this.checkSuggestions();
        this.optimizationRequestObservers.forEach(((oldValue) => {
            return (obs) => obs.maybeNotifySetSuggestions(<OptimizationRequest><unknown>this, idx, oldValue, gemID, scope)
        })(oldValue));
    }

    public async _internal_setSuggestions(idx?: any, gemID?: any, scope?: any) {
        if (((typeof idx === 'number') || idx === null) && ((typeof gemID === 'number') || gemID === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._internal_setSuggestions$int$long$umlp_backendrte_common_NotificationScope(idx, gemID, scope);
        } else if (((typeof idx === 'number') || idx === null) && ((typeof gemID === 'number') || gemID === null) && scope === undefined) {
            return <any>await this._internal_setSuggestions$int$long(idx, gemID);
        } else throw new Error('invalid overload');
    }

    public async removeSuggestions$ftdt_Suggestion$umlp_backendrte_common_NotificationScope(o: Suggestion, scope: NotificationScope): Promise<boolean> {
        if (await this._suggestions.contains(o.getGemId())){
            await this._internal_removeSuggestions$java_util_Set$umlp_backendrte_common_NotificationScope(/* singleton */[(await this._suggestions.indexOfId(o.getGemId()))], scope);
            return true;
        }
        return false;
    }

    public async removeSuggestions(o?: any, scope?: any): Promise<any> {
        if (((o != null && o instanceof <any>Suggestion) || o === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.removeSuggestions$ftdt_Suggestion$umlp_backendrte_common_NotificationScope(o, scope);
        } else if (((typeof o === 'number') || o === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.removeSuggestions$int$umlp_backendrte_common_NotificationScope(o, scope);
        } else if (((o != null && o instanceof <any>Suggestion) || o === null) && scope === undefined) {
            return <any>await this.removeSuggestions$ftdt_Suggestion(o);
        } else if (((typeof o === 'number') || o === null) && scope === undefined) {
            return <any>await this.removeSuggestions$int(o);
        } else throw new Error('invalid overload');
    }

    public async removeSuggestions$int$umlp_backendrte_common_NotificationScope(idx: number, scope: NotificationScope): Promise<Suggestion> {
        const c: Suggestion = await this._suggestions.get(idx);
        await this._internal_removeSuggestions$java_util_Set$umlp_backendrte_common_NotificationScope(/* singleton */[idx], scope);
        return c;
    }

    public async _internal_removeSuggestions$java_util_Set$umlp_backendrte_common_NotificationScope(idxs: Array<number>, scope: NotificationScope) {
        const idxToId: Map<number, number> = <any>(new Map());
        for(let index = 0; index < idxs.length; index++) {
            let idx = idxs[index];
            {
                /* put */idxToId.set(idx, (await this._suggestions.getID(idx)));
            }
        }
        await this._suggestions._internal_remove(idxs);
        this.checkSuggestions();
        {
            let array = /* entrySet */([...idxToId.entries()]);
            for(let index = 0; index < array.length; index++) {
                let e = array[index];
                {
                    this.optimizationRequestObservers.forEach(((e) => {
                        return async (obs) => await obs.maybeNotifyRemoveSuggestions(<OptimizationRequest><unknown>this, /* getValue */e[1], /* getKey */e[0], scope)
                    })(e));
                }
            }
        }
    }

    public async _internal_removeSuggestions(idxs?: any, scope?: any) {
        if (((idxs != null && (idxs instanceof Array)) || idxs === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._internal_removeSuggestions$java_util_Set$umlp_backendrte_common_NotificationScope(idxs, scope);
        } else if (((idxs != null && (idxs instanceof Array)) || idxs === null) && scope === undefined) {
            return <any>await this._internal_removeSuggestions$java_util_Set(idxs);
        } else throw new Error('invalid overload');
    }

    public async addSuggestions$ftdt_Suggestion(o: Suggestion) {
        await this.addSuggestions$ftdt_Suggestion$umlp_backendrte_common_NotificationScope(o, NotificationScope.ALL);
    }

    public async addSuggestions$int$ftdt_Suggestion(index: number, o: Suggestion) {
        await this.addSuggestions$int$ftdt_Suggestion$umlp_backendrte_common_NotificationScope(index, o, NotificationScope.ALL);
    }

    public async addAllSuggestionss$java_util_Collection(l: Array<Suggestion>) {
        await this.addAllSuggestionss$java_util_Collection$umlp_backendrte_common_NotificationScope(l, NotificationScope.ALL);
    }

    public async addAllSuggestionss$int$java_util_List(idx: number, l: IUMLPList<Suggestion>) {
        await this.addAllSuggestionss$int$java_util_List$umlp_backendrte_common_NotificationScope(idx, l, NotificationScope.ALL);
    }

    public async _internal_addSuggestions$int$java_util_List(idx: number, gemIDs: IUMLPList<number>) {
        await this._internal_addSuggestions$int$java_util_List$umlp_backendrte_common_NotificationScope(idx, gemIDs, NotificationScope.ALL);
    }

    public async INTERNAL_addSuggestionsId$int$long(idx: number, gemID: number) {
        await this.INTERNAL_addSuggestionsId$int$long$umlp_backendrte_common_NotificationScope(idx, gemID, NotificationScope.ALL);
    }

    public async _internal_setSuggestions$int$long(idx: number, gemID: number) {
        await this._internal_setSuggestions$int$long$umlp_backendrte_common_NotificationScope(idx, gemID, NotificationScope.ALL);
    }

    public async removeSuggestions$ftdt_Suggestion(o: Suggestion): Promise<boolean> {
        return await this.removeSuggestions$ftdt_Suggestion$umlp_backendrte_common_NotificationScope(o, NotificationScope.ALL);
    }

    public async removeSuggestions$int(idx: number): Promise<Suggestion> {
        return await this.removeSuggestions$int$umlp_backendrte_common_NotificationScope(idx, NotificationScope.ALL);
    }

    public async _internal_removeSuggestions$java_util_Set(idxs: Array<number>) {
        await this._internal_removeSuggestions$java_util_Set$umlp_backendrte_common_NotificationScope(idxs, NotificationScope.ALL);
    }

    public async removeSuggestionsByIdSure(gemId: number) {
        await this._suggestions.removeIdSure(gemId);
    }

    public async clearSuggestionss() {
        const var1: any = new UMLPArrayList(this._suggestions).iterator();
        while((var1.hasNext())) {{
            const element: Suggestion = <Suggestion>var1.next();
            await this.removeSuggestions$ftdt_Suggestion(element);
        }};
    }

    public async retainAllSuggestionss(o: Array<Suggestion>) {
        if (o == null){
            throw Object.defineProperty(new Error("Null argument not allowed here"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.IllegalArgumentException','java.lang.Exception'] });
        }
        for(let index = 0; index < o.length; index++) {
            let s = o[index];
            {
                await this.removeSuggestions$ftdt_Suggestion(s);
            }
        }
    }

    public setSuggestionsPresent(val: boolean) {
    }

    public checkOCLConstraints(): boolean {
        const res: boolean = true;
        return res;
    }

    public getFixMHighBay01ValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getFixMMultiProcessing01ValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getFixMSortingLine01ValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getFixMVacuumGripper02ValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getFixMVacuumGripper01ValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getSuggestionsValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getRunIdValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getFixMConveyorBelt01ValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getFixGValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    // Generated by the umlp.jsweet.extension.umlp.UMLPRTEImportAdapter
    public isBuildFinished(): boolean {
        return true;
    }

    public  __className: string = "OptimizationRequest";
}
OptimizationRequest["__class"] = "ftdt.OptimizationRequest";
OptimizationRequest["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { OptimizationRequestErrorCollector } from 'ftdt/OptimizationRequestErrorCollector';


import { OptimizationRequestObserver } from 'ftdt/OptimizationRequestObserver';


import { Suggestion } from 'ftdt/Suggestion';

