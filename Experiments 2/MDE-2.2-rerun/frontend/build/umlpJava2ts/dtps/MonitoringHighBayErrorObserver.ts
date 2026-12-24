/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface MonitoringHighBayErrorObserver {
    notifyActDownInvalid(monitoringHighBay: MonitoringHighBay, msg: string);

    notifyActUpInvalid(monitoringHighBay: MonitoringHighBay, msg: string);

    notifyActCantileverForwardInvalid(monitoringHighBay: MonitoringHighBay, msg: string);

    notifyActCantileverBackwardInvalid(monitoringHighBay: MonitoringHighBay, msg: string);

    notifyNameInvalid(monitoringHighBay: MonitoringHighBay, msg: string);

    notifyDisplayNameInvalid(monitoringHighBay: MonitoringHighBay, msg: string);

    notifyMqttTopicInvalid(monitoringHighBay: MonitoringHighBay, msg: string);

    notifyStateInvalid(monitoringHighBay: MonitoringHighBay, msg: string);

    notifyTemperatureInvalid(monitoringHighBay: MonitoringHighBay, msg: string);

    notifyRpmInvalid(monitoringHighBay: MonitoringHighBay, msg: string);

    notifyCo2PerEventInvalid(monitoringHighBay: MonitoringHighBay, msg: string);

    notifyElectricityKwhPerEventInvalid(monitoringHighBay: MonitoringHighBay, msg: string);

    notifyLastMaintenanceInvalid(monitoringHighBay: MonitoringHighBay, msg: string);

    notifyMaintenanceDueInvalid(monitoringHighBay: MonitoringHighBay, msg: string);

    notifyRegistrationIndexInvalid(monitoringHighBay: MonitoringHighBay, msg: string);

    notifyLineIndexInvalid(monitoringHighBay: MonitoringHighBay, msg: string);
}



import { MonitoringHighBay } from 'dtps/MonitoringHighBay';

