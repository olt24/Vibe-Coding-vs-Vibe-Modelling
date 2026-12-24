/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface MonitoringMultiProcessingErrorObserver {
    notifyConveyorRunningInvalid(monitoringMultiProcessing: MonitoringMultiProcessing, msg: string);

    notifyActOvenInwardInvalid(monitoringMultiProcessing: MonitoringMultiProcessing, msg: string);

    notifySensOvenInvalid(monitoringMultiProcessing: MonitoringMultiProcessing, msg: string);

    notifyOvenLightInvalid(monitoringMultiProcessing: MonitoringMultiProcessing, msg: string);

    notifyActGripperToOvenInvalid(monitoringMultiProcessing: MonitoringMultiProcessing, msg: string);

    notifySensTurntablePosVacuumInvalid(monitoringMultiProcessing: MonitoringMultiProcessing, msg: string);

    notifyActRotClockwiseInvalid(monitoringMultiProcessing: MonitoringMultiProcessing, msg: string);

    notifySensTurntablePosSawInvalid(monitoringMultiProcessing: MonitoringMultiProcessing, msg: string);

    notifyActSawInvalid(monitoringMultiProcessing: MonitoringMultiProcessing, msg: string);

    notifyConveyorForwardInvalid(monitoringMultiProcessing: MonitoringMultiProcessing, msg: string);

    notifyCompressorInvalid(monitoringMultiProcessing: MonitoringMultiProcessing, msg: string);

    notifyNameInvalid(monitoringMultiProcessing: MonitoringMultiProcessing, msg: string);

    notifyDisplayNameInvalid(monitoringMultiProcessing: MonitoringMultiProcessing, msg: string);

    notifyMqttTopicInvalid(monitoringMultiProcessing: MonitoringMultiProcessing, msg: string);

    notifyStateInvalid(monitoringMultiProcessing: MonitoringMultiProcessing, msg: string);

    notifyTemperatureInvalid(monitoringMultiProcessing: MonitoringMultiProcessing, msg: string);

    notifyRpmInvalid(monitoringMultiProcessing: MonitoringMultiProcessing, msg: string);

    notifyCo2PerEventInvalid(monitoringMultiProcessing: MonitoringMultiProcessing, msg: string);

    notifyElectricityKwhPerEventInvalid(monitoringMultiProcessing: MonitoringMultiProcessing, msg: string);

    notifyLastMaintenanceInvalid(monitoringMultiProcessing: MonitoringMultiProcessing, msg: string);

    notifyMaintenanceDueInvalid(monitoringMultiProcessing: MonitoringMultiProcessing, msg: string);

    notifyRegistrationIndexInvalid(monitoringMultiProcessing: MonitoringMultiProcessing, msg: string);

    notifyLineIndexInvalid(monitoringMultiProcessing: MonitoringMultiProcessing, msg: string);
}



import { MonitoringMultiProcessing } from 'dtps/MonitoringMultiProcessing';

