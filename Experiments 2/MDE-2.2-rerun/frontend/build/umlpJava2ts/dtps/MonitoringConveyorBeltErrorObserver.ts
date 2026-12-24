/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface MonitoringConveyorBeltErrorObserver {
    notifyForwardInvalid(monitoringConveyorBelt: MonitoringConveyorBelt, msg: string);

    notifyConveyorRunningInvalid(monitoringConveyorBelt: MonitoringConveyorBelt, msg: string);

    notifyNameInvalid(monitoringConveyorBelt: MonitoringConveyorBelt, msg: string);

    notifyDisplayNameInvalid(monitoringConveyorBelt: MonitoringConveyorBelt, msg: string);

    notifyMqttTopicInvalid(monitoringConveyorBelt: MonitoringConveyorBelt, msg: string);

    notifyStateInvalid(monitoringConveyorBelt: MonitoringConveyorBelt, msg: string);

    notifyTemperatureInvalid(monitoringConveyorBelt: MonitoringConveyorBelt, msg: string);

    notifyRpmInvalid(monitoringConveyorBelt: MonitoringConveyorBelt, msg: string);

    notifyCo2PerEventInvalid(monitoringConveyorBelt: MonitoringConveyorBelt, msg: string);

    notifyElectricityKwhPerEventInvalid(monitoringConveyorBelt: MonitoringConveyorBelt, msg: string);

    notifyLastMaintenanceInvalid(monitoringConveyorBelt: MonitoringConveyorBelt, msg: string);

    notifyMaintenanceDueInvalid(monitoringConveyorBelt: MonitoringConveyorBelt, msg: string);

    notifyRegistrationIndexInvalid(monitoringConveyorBelt: MonitoringConveyorBelt, msg: string);

    notifyLineIndexInvalid(monitoringConveyorBelt: MonitoringConveyorBelt, msg: string);
}



import { MonitoringConveyorBelt } from 'dtps/MonitoringConveyorBelt';

