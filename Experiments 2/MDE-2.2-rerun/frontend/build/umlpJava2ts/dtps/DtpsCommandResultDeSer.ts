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

export class DtpsCommandResultDeSer extends CommandResultDeSer {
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
            case "dtps.GlobalStats":
                {
                    res = ((await new GlobalStatsDeSer().fromJson(val)) != null ? (await new GlobalStatsDeSer().fromJson(val)) : null);
                    break;
                };
            case "dtps.MonitoringSortingLine":
                {
                    res = ((await new MonitoringSortingLineDeSer().fromJson(val)) != null ? (await new MonitoringSortingLineDeSer().fromJson(val)) : null);
                    break;
                };
            case "dtps.MonitoringVacuumGripper":
                {
                    res = ((await new MonitoringVacuumGripperDeSer().fromJson(val)) != null ? (await new MonitoringVacuumGripperDeSer().fromJson(val)) : null);
                    break;
                };
            case "dtps.MonitoringConveyorBelt":
                {
                    res = ((await new MonitoringConveyorBeltDeSer().fromJson(val)) != null ? (await new MonitoringConveyorBeltDeSer().fromJson(val)) : null);
                    break;
                };
            case "dtps.MonitoringMultiProcessing":
                {
                    res = ((await new MonitoringMultiProcessingDeSer().fromJson(val)) != null ? (await new MonitoringMultiProcessingDeSer().fromJson(val)) : null);
                    break;
                };
            case "dtps.MonitoringHighBay":
                {
                    res = ((await new MonitoringHighBayDeSer().fromJson(val)) != null ? (await new MonitoringHighBayDeSer().fromJson(val)) : null);
                    break;
                };
            case "dtps.Simulation":
                {
                    res = ((await new SimulationDeSer().fromJson(val)) != null ? (await new SimulationDeSer().fromJson(val)) : null);
                    break;
                };
            case "dtps.SimConfig":
                {
                    res = ((await new SimConfigDeSer().fromJson(val)) != null ? (await new SimConfigDeSer().fromJson(val)) : null);
                    break;
                };
            case "dtps.SimSortingLine":
                {
                    res = ((await new SimSortingLineDeSer().fromJson(val)) != null ? (await new SimSortingLineDeSer().fromJson(val)) : null);
                    break;
                };
            case "dtps.SimVacuumGripper":
                {
                    res = ((await new SimVacuumGripperDeSer().fromJson(val)) != null ? (await new SimVacuumGripperDeSer().fromJson(val)) : null);
                    break;
                };
            case "dtps.SimConveyorBelt":
                {
                    res = ((await new SimConveyorBeltDeSer().fromJson(val)) != null ? (await new SimConveyorBeltDeSer().fromJson(val)) : null);
                    break;
                };
            case "dtps.SimMultiProcessing":
                {
                    res = ((await new SimMultiProcessingDeSer().fromJson(val)) != null ? (await new SimMultiProcessingDeSer().fromJson(val)) : null);
                    break;
                };
            case "dtps.SimHighBay":
                {
                    res = ((await new SimHighBayDeSer().fromJson(val)) != null ? (await new SimHighBayDeSer().fromJson(val)) : null);
                    break;
                };
            case "dtps.SimMachineResult":
                {
                    res = ((await new SimMachineResultDeSer().fromJson(val)) != null ? (await new SimMachineResultDeSer().fromJson(val)) : null);
                    break;
                };
            case "dtps.Schedule":
                {
                    res = ((await new ScheduleDeSer().fromJson(val)) != null ? (await new ScheduleDeSer().fromJson(val)) : null);
                    break;
                };
            case "dtps.SchedulingService":
                {
                    res = ((await new SchedulingServiceDeSer().fromJson(val)) != null ? (await new SchedulingServiceDeSer().fromJson(val)) : null);
                    break;
                };
            case "dtps.SimulationService":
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
        case "dtps.GlobalStats":
            {
                new GlobalStatsDeSer().buildJson(<GlobalStats>o, printer);
                break;
            };
        case "dtps.MonitoringSortingLine":
            {
                new MonitoringSortingLineDeSer().buildJson(<MonitoringSortingLine>o, printer);
                break;
            };
        case "dtps.MonitoringVacuumGripper":
            {
                new MonitoringVacuumGripperDeSer().buildJson(<MonitoringVacuumGripper>o, printer);
                break;
            };
        case "dtps.MonitoringConveyorBelt":
            {
                new MonitoringConveyorBeltDeSer().buildJson(<MonitoringConveyorBelt>o, printer);
                break;
            };
        case "dtps.MonitoringMultiProcessing":
            {
                new MonitoringMultiProcessingDeSer().buildJson(<MonitoringMultiProcessing>o, printer);
                break;
            };
        case "dtps.MonitoringHighBay":
            {
                new MonitoringHighBayDeSer().buildJson(<MonitoringHighBay>o, printer);
                break;
            };
        case "dtps.Simulation":
            {
                await new SimulationDeSer().buildJson(<Simulation>o, printer);
                break;
            };
        case "dtps.SimConfig":
            {
                new SimConfigDeSer().buildJson(<SimConfig>o, printer);
                break;
            };
        case "dtps.SimSortingLine":
            {
                new SimSortingLineDeSer().buildJson(<SimSortingLine>o, printer);
                break;
            };
        case "dtps.SimVacuumGripper":
            {
                new SimVacuumGripperDeSer().buildJson(<SimVacuumGripper>o, printer);
                break;
            };
        case "dtps.SimConveyorBelt":
            {
                new SimConveyorBeltDeSer().buildJson(<SimConveyorBelt>o, printer);
                break;
            };
        case "dtps.SimMultiProcessing":
            {
                new SimMultiProcessingDeSer().buildJson(<SimMultiProcessing>o, printer);
                break;
            };
        case "dtps.SimHighBay":
            {
                new SimHighBayDeSer().buildJson(<SimHighBay>o, printer);
                break;
            };
        case "dtps.SimMachineResult":
            {
                new SimMachineResultDeSer().buildJson(<SimMachineResult>o, printer);
                break;
            };
        case "dtps.Schedule":
            {
                new ScheduleDeSer().buildJson(<Schedule>o, printer);
                break;
            };
        case "dtps.SchedulingService":
            {
                new SchedulingServiceDeSer().buildJson(<SchedulingService>o, printer);
                break;
            };
        case "dtps.SimulationService":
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
        case "dtps.GlobalStats":
            {
                return true;
            };
        case "dtps.MonitoringSortingLine":
            {
                return true;
            };
        case "dtps.MonitoringVacuumGripper":
            {
                return true;
            };
        case "dtps.MonitoringConveyorBelt":
            {
                return true;
            };
        case "dtps.MonitoringMultiProcessing":
            {
                return true;
            };
        case "dtps.MonitoringHighBay":
            {
                return true;
            };
        case "dtps.Simulation":
            {
                return true;
            };
        case "dtps.SimConfig":
            {
                return true;
            };
        case "dtps.SimSortingLine":
            {
                return true;
            };
        case "dtps.SimVacuumGripper":
            {
                return true;
            };
        case "dtps.SimConveyorBelt":
            {
                return true;
            };
        case "dtps.SimMultiProcessing":
            {
                return true;
            };
        case "dtps.SimHighBay":
            {
                return true;
            };
        case "dtps.SimMachineResult":
            {
                return true;
            };
        case "dtps.Schedule":
            {
                return true;
            };
        case "dtps.SchedulingService":
            {
                return true;
            };
        case "dtps.SimulationService":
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
DtpsCommandResultDeSer["__class"] = "dtps.DtpsCommandResultDeSer";
DtpsCommandResultDeSer["__interfaces"] = ["umlp.backendrte.command.JsonDeSer","umlp.backendrte.command.DeSer"];





import { SimulationService } from 'dtps/SimulationService';


import { SchedulingService } from 'dtps/SchedulingService';


import { Schedule } from 'dtps/Schedule';


import { SimMachineResult } from 'dtps/SimMachineResult';


import { SimHighBay } from 'dtps/SimHighBay';


import { SimMultiProcessing } from 'dtps/SimMultiProcessing';


import { SimConveyorBelt } from 'dtps/SimConveyorBelt';


import { SimVacuumGripper } from 'dtps/SimVacuumGripper';


import { SimSortingLine } from 'dtps/SimSortingLine';


import { SimConfig } from 'dtps/SimConfig';


import { Simulation } from 'dtps/Simulation';


import { MonitoringHighBay } from 'dtps/MonitoringHighBay';


import { MonitoringMultiProcessing } from 'dtps/MonitoringMultiProcessing';


import { MonitoringConveyorBelt } from 'dtps/MonitoringConveyorBelt';


import { MonitoringVacuumGripper } from 'dtps/MonitoringVacuumGripper';


import { MonitoringSortingLine } from 'dtps/MonitoringSortingLine';


import { GlobalStats } from 'dtps/GlobalStats';


import { SimulationServiceDeSer } from 'dtps/SimulationServiceDeSer';


import { SchedulingServiceDeSer } from 'dtps/SchedulingServiceDeSer';


import { ScheduleDeSer } from 'dtps/ScheduleDeSer';


import { SimMachineResultDeSer } from 'dtps/SimMachineResultDeSer';


import { SimHighBayDeSer } from 'dtps/SimHighBayDeSer';


import { SimMultiProcessingDeSer } from 'dtps/SimMultiProcessingDeSer';


import { SimConveyorBeltDeSer } from 'dtps/SimConveyorBeltDeSer';


import { SimVacuumGripperDeSer } from 'dtps/SimVacuumGripperDeSer';


import { SimSortingLineDeSer } from 'dtps/SimSortingLineDeSer';


import { SimConfigDeSer } from 'dtps/SimConfigDeSer';


import { SimulationDeSer } from 'dtps/SimulationDeSer';


import { MonitoringHighBayDeSer } from 'dtps/MonitoringHighBayDeSer';


import { MonitoringMultiProcessingDeSer } from 'dtps/MonitoringMultiProcessingDeSer';


import { MonitoringConveyorBeltDeSer } from 'dtps/MonitoringConveyorBeltDeSer';


import { MonitoringVacuumGripperDeSer } from 'dtps/MonitoringVacuumGripperDeSer';


import { MonitoringSortingLineDeSer } from 'dtps/MonitoringSortingLineDeSer';


import { GlobalStatsDeSer } from 'dtps/GlobalStatsDeSer';

