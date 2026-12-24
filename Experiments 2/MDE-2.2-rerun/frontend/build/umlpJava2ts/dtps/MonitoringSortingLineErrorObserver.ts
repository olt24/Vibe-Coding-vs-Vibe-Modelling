/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface MonitoringSortingLineErrorObserver {
    notifyConveyorRunningInvalid(monitoringSortingLine: MonitoringSortingLine, msg: string);

    notifyCompressorRunningInvalid(monitoringSortingLine: MonitoringSortingLine, msg: string);

    notifyActRedEjectorInvalid(monitoringSortingLine: MonitoringSortingLine, msg: string);

    notifyNameInvalid(monitoringSortingLine: MonitoringSortingLine, msg: string);

    notifyDisplayNameInvalid(monitoringSortingLine: MonitoringSortingLine, msg: string);

    notifyMqttTopicInvalid(monitoringSortingLine: MonitoringSortingLine, msg: string);

    notifyStateInvalid(monitoringSortingLine: MonitoringSortingLine, msg: string);

    notifyTemperatureInvalid(monitoringSortingLine: MonitoringSortingLine, msg: string);

    notifyRpmInvalid(monitoringSortingLine: MonitoringSortingLine, msg: string);

    notifyCo2PerEventInvalid(monitoringSortingLine: MonitoringSortingLine, msg: string);

    notifyElectricityKwhPerEventInvalid(monitoringSortingLine: MonitoringSortingLine, msg: string);

    notifyLastMaintenanceInvalid(monitoringSortingLine: MonitoringSortingLine, msg: string);

    notifyMaintenanceDueInvalid(monitoringSortingLine: MonitoringSortingLine, msg: string);

    notifyRegistrationIndexInvalid(monitoringSortingLine: MonitoringSortingLine, msg: string);

    notifyLineIndexInvalid(monitoringSortingLine: MonitoringSortingLine, msg: string);
}



import { MonitoringSortingLine } from 'dtps/MonitoringSortingLine';

