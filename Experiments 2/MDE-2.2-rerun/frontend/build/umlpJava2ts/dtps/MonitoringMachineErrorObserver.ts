/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface MonitoringMachineErrorObserver {
    notifyNameInvalid(monitoringMachine: MonitoringMachine, msg: string);

    notifyDisplayNameInvalid(monitoringMachine: MonitoringMachine, msg: string);

    notifyMqttTopicInvalid(monitoringMachine: MonitoringMachine, msg: string);

    notifyStateInvalid(monitoringMachine: MonitoringMachine, msg: string);

    notifyTemperatureInvalid(monitoringMachine: MonitoringMachine, msg: string);

    notifyRpmInvalid(monitoringMachine: MonitoringMachine, msg: string);

    notifyCo2PerEventInvalid(monitoringMachine: MonitoringMachine, msg: string);

    notifyElectricityKwhPerEventInvalid(monitoringMachine: MonitoringMachine, msg: string);

    notifyLastMaintenanceInvalid(monitoringMachine: MonitoringMachine, msg: string);

    notifyMaintenanceDueInvalid(monitoringMachine: MonitoringMachine, msg: string);

    notifyRegistrationIndexInvalid(monitoringMachine: MonitoringMachine, msg: string);

    notifyLineIndexInvalid(monitoringMachine: MonitoringMachine, msg: string);
}



import { MonitoringMachine } from 'dtps/MonitoringMachine';

