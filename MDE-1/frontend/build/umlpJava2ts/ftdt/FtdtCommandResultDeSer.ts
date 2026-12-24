/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandResult } from '@umlp/commonj2ts';
import { CommandResultDeSer } from '@umlp/commonj2ts';
import { ListResult } from '@umlp/commonj2ts';
import { SimpleResult } from '@umlp/commonj2ts';
import { ValidationResult } from '@umlp/commonj2ts';
import { BaseClassObjectMapper } from '@umlp/commonj2ts';
import { DomainValidationResult } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class FtdtCommandResultDeSer extends CommandResultDeSer {
    public async buildJson(result: CommandResult<any>, printer: JsonPrinter) {
        await super.buildJson(result, printer);
        if (result.isSimpleResult()){
            const tp: string = result.getTypeParameter();
            if (BaseClassObjectMapper.canDeSer(tp)){
                return;
            }
            if (await result.asSimpleResult().isSuccessful()){
                printer.beginObject("value");
                await this.serSingleValue(result.asSimpleResult().get(), printer, tp);
                printer.endObject();
            }
        }
        if (result.isListResult()){
            const tp: string = result.getTypeParameter();
            if (BaseClassObjectMapper.canDeSer(tp)){
                return;
            }
            if (await result.asListResult().isSuccessful()){
                printer.beginArray("list");
                for await(let o of (await result.asListResult().get())) {
                                        {
                        printer.beginObject();
                        await this.serSingleValue(o, printer, tp);
                        printer.endObject();
                    }
                }
                printer.endArray();
            }
        }
        if (result.isValidationResult()){
            const tp: string = result.getTypeParameter();
            printer.member("successful", (await result.asValidationResult().isSuccessful()));
            printer.beginObject("value");
            await this.serSingleValue(result.asValidationResult().get(), printer, tp);
            printer.endObject();
        }
    }

    async fromJson(jsonObject: any): Promise<(CommandResult<any> | null)> {
        const fromSuper: (CommandResult<any> | null) = await super.fromJson(jsonObject);
        if ((fromSuper != null)){
            return fromSuper;
        }
        const success: boolean = (/* getBooleanMemberOpt */jsonObject["successful"] != null ? /* getBooleanMemberOpt */jsonObject["successful"] : false);
        if ((/* getBooleanMemberOpt */jsonObject["simpleResult"] != null ? /* getBooleanMemberOpt */jsonObject["simpleResult"] : false)){
            const tp: string = /* getStringMember */jsonObject["typeParameter"];
            if (success){
                const res: any = await this.deserSingleValue(/* getMember */jsonObject["value"], tp);
                if (res == null){
                    return null;
                }
                return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimpleResult().createFromObject(/* getLongMember */jsonObject["commandId"], res, tp));
            } else {
                return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimpleResult().createFromLoadingState(/* getLongMember */jsonObject["commandId"], LoadingState.FAILED_TO_LOAD, tp));
            }
        }
        if ((/* getBooleanMemberOpt */jsonObject["listResult"] != null ? /* getBooleanMemberOpt */jsonObject["listResult"] : false)){
            const tp: string = /* getStringMember */jsonObject["typeParameter"];
            if (success){
                const res: IUMLPList<any> = <any>(new UMLPArrayList());
                for await(let o of (await /* getArrayMember */jsonObject["list"])) {
                                        {
                        await res.add((await this.deserSingleValue(o, tp)));
                    }
                }
                if (res == null){
                    return null;
                }
                return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(ListResult.of<any, any>(/* getLongMember */jsonObject["commandId"], res, tp));
            } else {
                return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(ListResult.error<any, any>(/* getLongMember */jsonObject["commandId"], tp));
            }
        }
        if ((/* getBooleanMemberOpt */jsonObject["validationResult"] != null ? /* getBooleanMemberOpt */jsonObject["validationResult"] : false)){
            const tp: string = /* getStringMember */jsonObject["typeParameter"];
            const res: any = await this.deserSingleValue(/* getMember */jsonObject["value"], tp);
            if (res == null){
                return null;
            }
            return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new ValidationResult(/* getLongMember */jsonObject["commandId"], <DomainValidationResult>res, tp));
        }
        return null;
    }

    async deserSingleValue(val: any, tp: string): Promise<any> {
        let res: any = null;
        if (BaseClassObjectMapper.canDeSer(tp)){
            const value: any = val;
            res = ((await BaseClassObjectMapper.deserialize<any>(/* toString */value, tp)) != null ? (await BaseClassObjectMapper.deserialize<any>(/* toString */value, tp)) : null);
        } else {
            switch((tp)) {
            case "ftdt.SortingLineTwin":
                {
                    res = ((await new SortingLineTwinDeSer().fromJson(val)) != null ? (await new SortingLineTwinDeSer().fromJson(val)) : null);
                    break;
                };
            case "ftdt.VacuumGripperTwin":
                {
                    res = ((await new VacuumGripperTwinDeSer().fromJson(val)) != null ? (await new VacuumGripperTwinDeSer().fromJson(val)) : null);
                    break;
                };
            case "ftdt.ConveyorBeltTwin":
                {
                    res = ((await new ConveyorBeltTwinDeSer().fromJson(val)) != null ? (await new ConveyorBeltTwinDeSer().fromJson(val)) : null);
                    break;
                };
            case "ftdt.MultiProcessingTwin":
                {
                    res = ((await new MultiProcessingTwinDeSer().fromJson(val)) != null ? (await new MultiProcessingTwinDeSer().fromJson(val)) : null);
                    break;
                };
            case "ftdt.HighBayTwin":
                {
                    res = ((await new HighBayTwinDeSer().fromJson(val)) != null ? (await new HighBayTwinDeSer().fromJson(val)) : null);
                    break;
                };
            case "ftdt.SortingLineSnapshot":
                {
                    res = ((await new SortingLineSnapshotDeSer().fromJson(val)) != null ? (await new SortingLineSnapshotDeSer().fromJson(val)) : null);
                    break;
                };
            case "ftdt.VacuumGripperSnapshot":
                {
                    res = ((await new VacuumGripperSnapshotDeSer().fromJson(val)) != null ? (await new VacuumGripperSnapshotDeSer().fromJson(val)) : null);
                    break;
                };
            case "ftdt.ConveyorBeltSnapshot":
                {
                    res = ((await new ConveyorBeltSnapshotDeSer().fromJson(val)) != null ? (await new ConveyorBeltSnapshotDeSer().fromJson(val)) : null);
                    break;
                };
            case "ftdt.MultiProcessingSnapshot":
                {
                    res = ((await new MultiProcessingSnapshotDeSer().fromJson(val)) != null ? (await new MultiProcessingSnapshotDeSer().fromJson(val)) : null);
                    break;
                };
            case "ftdt.HighBaySnapshot":
                {
                    res = ((await new HighBaySnapshotDeSer().fromJson(val)) != null ? (await new HighBaySnapshotDeSer().fromJson(val)) : null);
                    break;
                };
            case "ftdt.ActivitySample":
                {
                    res = ((await new ActivitySampleDeSer().fromJson(val)) != null ? (await new ActivitySampleDeSer().fromJson(val)) : null);
                    break;
                };
            case "ftdt.SimulationRun":
                {
                    res = ((await new SimulationRunDeSer().fromJson(val)) != null ? (await new SimulationRunDeSer().fromJson(val)) : null);
                    break;
                };
            case "ftdt.SimulationParameters":
                {
                    res = ((await new SimulationParametersDeSer().fromJson(val)) != null ? (await new SimulationParametersDeSer().fromJson(val)) : null);
                    break;
                };
            case "ftdt.MachineResult":
                {
                    res = ((await new MachineResultDeSer().fromJson(val)) != null ? (await new MachineResultDeSer().fromJson(val)) : null);
                    break;
                };
            case "ftdt.SimPackage":
                {
                    res = ((await new SimPackageDeSer().fromJson(val)) != null ? (await new SimPackageDeSer().fromJson(val)) : null);
                    break;
                };
            case "ftdt.SimulatedTwin":
                {
                    res = ((await new SimulatedTwinDeSer().fromJson(val)) != null ? (await new SimulatedTwinDeSer().fromJson(val)) : null);
                    break;
                };
            case "ftdt.SimulatedActivitySample":
                {
                    res = ((await new SimulatedActivitySampleDeSer().fromJson(val)) != null ? (await new SimulatedActivitySampleDeSer().fromJson(val)) : null);
                    break;
                };
            case "ftdt.OptimizationRequest":
                {
                    res = ((await new OptimizationRequestDeSer().fromJson(val)) != null ? (await new OptimizationRequestDeSer().fromJson(val)) : null);
                    break;
                };
            case "ftdt.Suggestion":
                {
                    res = ((await new SuggestionDeSer().fromJson(val)) != null ? (await new SuggestionDeSer().fromJson(val)) : null);
                    break;
                };
            case "ftdt.OptimizationService":
                {
                    res = ((await new OptimizationServiceDeSer().fromJson(val)) != null ? (await new OptimizationServiceDeSer().fromJson(val)) : null);
                    break;
                };
            case "ftdt.SimulationService":
                {
                    res = ((await new SimulationServiceDeSer().fromJson(val)) != null ? (await new SimulationServiceDeSer().fromJson(val)) : null);
                    break;
                };
            default:
                {
                    Log.error("Can not deserialize value of type " + tp);
                };
            }
        }
        return res;
    }

    async serSingleValue(o: any, printer: JsonPrinter, tp: string) {
        switch((tp)) {
        case "ftdt.SortingLineTwin":
            {
                await new SortingLineTwinDeSer().buildJson(<SortingLineTwin>o, printer);
                break;
            };
        case "ftdt.VacuumGripperTwin":
            {
                await new VacuumGripperTwinDeSer().buildJson(<VacuumGripperTwin>o, printer);
                break;
            };
        case "ftdt.ConveyorBeltTwin":
            {
                await new ConveyorBeltTwinDeSer().buildJson(<ConveyorBeltTwin>o, printer);
                break;
            };
        case "ftdt.MultiProcessingTwin":
            {
                await new MultiProcessingTwinDeSer().buildJson(<MultiProcessingTwin>o, printer);
                break;
            };
        case "ftdt.HighBayTwin":
            {
                await new HighBayTwinDeSer().buildJson(<HighBayTwin>o, printer);
                break;
            };
        case "ftdt.SortingLineSnapshot":
            {
                await new SortingLineSnapshotDeSer().buildJson(<SortingLineSnapshot>o, printer);
                break;
            };
        case "ftdt.VacuumGripperSnapshot":
            {
                await new VacuumGripperSnapshotDeSer().buildJson(<VacuumGripperSnapshot>o, printer);
                break;
            };
        case "ftdt.ConveyorBeltSnapshot":
            {
                await new ConveyorBeltSnapshotDeSer().buildJson(<ConveyorBeltSnapshot>o, printer);
                break;
            };
        case "ftdt.MultiProcessingSnapshot":
            {
                await new MultiProcessingSnapshotDeSer().buildJson(<MultiProcessingSnapshot>o, printer);
                break;
            };
        case "ftdt.HighBaySnapshot":
            {
                await new HighBaySnapshotDeSer().buildJson(<HighBaySnapshot>o, printer);
                break;
            };
        case "ftdt.ActivitySample":
            {
                await new ActivitySampleDeSer().buildJson(<ActivitySample>o, printer);
                break;
            };
        case "ftdt.SimulationRun":
            {
                await new SimulationRunDeSer().buildJson(<SimulationRun>o, printer);
                break;
            };
        case "ftdt.SimulationParameters":
            {
                await new SimulationParametersDeSer().buildJson(<SimulationParameters>o, printer);
                break;
            };
        case "ftdt.MachineResult":
            {
                new MachineResultDeSer().buildJson(<MachineResult>o, printer);
                break;
            };
        case "ftdt.SimPackage":
            {
                new SimPackageDeSer().buildJson(<SimPackage>o, printer);
                break;
            };
        case "ftdt.SimulatedTwin":
            {
                new SimulatedTwinDeSer().buildJson(<SimulatedTwin>o, printer);
                break;
            };
        case "ftdt.SimulatedActivitySample":
            {
                await new SimulatedActivitySampleDeSer().buildJson(<SimulatedActivitySample>o, printer);
                break;
            };
        case "ftdt.OptimizationRequest":
            {
                await new OptimizationRequestDeSer().buildJson(<OptimizationRequest>o, printer);
                break;
            };
        case "ftdt.Suggestion":
            {
                await new SuggestionDeSer().buildJson(<Suggestion>o, printer);
                break;
            };
        case "ftdt.OptimizationService":
            {
                new OptimizationServiceDeSer().buildJson(<OptimizationService>o, printer);
                break;
            };
        case "ftdt.SimulationService":
            {
                new SimulationServiceDeSer().buildJson(<SimulationService>o, printer);
                break;
            };
        default:
            {
                Log.error("Can not serialize value of type " + tp);
            };
        }
    }

    canDeser(tp: string): boolean {
        switch((tp)) {
        case "ftdt.SortingLineTwin":
            {
                return true;
            };
        case "ftdt.VacuumGripperTwin":
            {
                return true;
            };
        case "ftdt.ConveyorBeltTwin":
            {
                return true;
            };
        case "ftdt.MultiProcessingTwin":
            {
                return true;
            };
        case "ftdt.HighBayTwin":
            {
                return true;
            };
        case "ftdt.SortingLineSnapshot":
            {
                return true;
            };
        case "ftdt.VacuumGripperSnapshot":
            {
                return true;
            };
        case "ftdt.ConveyorBeltSnapshot":
            {
                return true;
            };
        case "ftdt.MultiProcessingSnapshot":
            {
                return true;
            };
        case "ftdt.HighBaySnapshot":
            {
                return true;
            };
        case "ftdt.ActivitySample":
            {
                return true;
            };
        case "ftdt.SimulationRun":
            {
                return true;
            };
        case "ftdt.SimulationParameters":
            {
                return true;
            };
        case "ftdt.MachineResult":
            {
                return true;
            };
        case "ftdt.SimPackage":
            {
                return true;
            };
        case "ftdt.SimulatedTwin":
            {
                return true;
            };
        case "ftdt.SimulatedActivitySample":
            {
                return true;
            };
        case "ftdt.OptimizationRequest":
            {
                return true;
            };
        case "ftdt.Suggestion":
            {
                return true;
            };
        case "ftdt.OptimizationService":
            {
                return true;
            };
        case "ftdt.SimulationService":
            {
                return true;
            };
        default:
            {
                return super.canDeser(tp);
            };
        }
    }

    constructor() {
        super();
    }
}
FtdtCommandResultDeSer["__class"] = "ftdt.FtdtCommandResultDeSer";
FtdtCommandResultDeSer["__interfaces"] = ["umlp.backendrte.command.JsonDeSer","umlp.backendrte.command.DeSer"];





import { SimulationService } from 'ftdt/SimulationService';


import { OptimizationService } from 'ftdt/OptimizationService';


import { Suggestion } from 'ftdt/Suggestion';


import { OptimizationRequest } from 'ftdt/OptimizationRequest';


import { SimulatedActivitySample } from 'ftdt/SimulatedActivitySample';


import { SimulatedTwin } from 'ftdt/SimulatedTwin';


import { SimPackage } from 'ftdt/SimPackage';


import { MachineResult } from 'ftdt/MachineResult';


import { SimulationParameters } from 'ftdt/SimulationParameters';


import { SimulationRun } from 'ftdt/SimulationRun';


import { ActivitySample } from 'ftdt/ActivitySample';


import { HighBaySnapshot } from 'ftdt/HighBaySnapshot';


import { MultiProcessingSnapshot } from 'ftdt/MultiProcessingSnapshot';


import { ConveyorBeltSnapshot } from 'ftdt/ConveyorBeltSnapshot';


import { VacuumGripperSnapshot } from 'ftdt/VacuumGripperSnapshot';


import { SortingLineSnapshot } from 'ftdt/SortingLineSnapshot';


import { HighBayTwin } from 'ftdt/HighBayTwin';


import { MultiProcessingTwin } from 'ftdt/MultiProcessingTwin';


import { ConveyorBeltTwin } from 'ftdt/ConveyorBeltTwin';


import { VacuumGripperTwin } from 'ftdt/VacuumGripperTwin';


import { SortingLineTwin } from 'ftdt/SortingLineTwin';


import { SimulationServiceDeSer } from 'ftdt/SimulationServiceDeSer';


import { OptimizationServiceDeSer } from 'ftdt/OptimizationServiceDeSer';


import { SuggestionDeSer } from 'ftdt/SuggestionDeSer';


import { OptimizationRequestDeSer } from 'ftdt/OptimizationRequestDeSer';


import { SimulatedActivitySampleDeSer } from 'ftdt/SimulatedActivitySampleDeSer';


import { SimulatedTwinDeSer } from 'ftdt/SimulatedTwinDeSer';


import { SimPackageDeSer } from 'ftdt/SimPackageDeSer';


import { MachineResultDeSer } from 'ftdt/MachineResultDeSer';


import { SimulationParametersDeSer } from 'ftdt/SimulationParametersDeSer';


import { SimulationRunDeSer } from 'ftdt/SimulationRunDeSer';


import { ActivitySampleDeSer } from 'ftdt/ActivitySampleDeSer';


import { HighBaySnapshotDeSer } from 'ftdt/HighBaySnapshotDeSer';


import { MultiProcessingSnapshotDeSer } from 'ftdt/MultiProcessingSnapshotDeSer';


import { ConveyorBeltSnapshotDeSer } from 'ftdt/ConveyorBeltSnapshotDeSer';


import { VacuumGripperSnapshotDeSer } from 'ftdt/VacuumGripperSnapshotDeSer';


import { SortingLineSnapshotDeSer } from 'ftdt/SortingLineSnapshotDeSer';


import { HighBayTwinDeSer } from 'ftdt/HighBayTwinDeSer';


import { MultiProcessingTwinDeSer } from 'ftdt/MultiProcessingTwinDeSer';


import { ConveyorBeltTwinDeSer } from 'ftdt/ConveyorBeltTwinDeSer';


import { VacuumGripperTwinDeSer } from 'ftdt/VacuumGripperTwinDeSer';


import { SortingLineTwinDeSer } from 'ftdt/SortingLineTwinDeSer';

