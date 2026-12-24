/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface SimMachineResultObserver {
    notifySetSimMachineResultId(simMachineResult: SimMachineResult, oldValue: string, o: string);

    maybeNotifySetSimMachineResultId(simMachineResult: SimMachineResult, oldValue: string, o: string, scope: NotificationScope);

    notifySetMachineName(simMachineResult: SimMachineResult, oldValue: string, o: string);

    maybeNotifySetMachineName(simMachineResult: SimMachineResult, oldValue: string, o: string, scope: NotificationScope);

    notifySetProcessedPackagesCount(simMachineResult: SimMachineResult, oldValue: number, o: number);

    maybeNotifySetProcessedPackagesCount(simMachineResult: SimMachineResult, oldValue: number, o: number, scope: NotificationScope);

    notifySetErrorCount(simMachineResult: SimMachineResult, oldValue: number, o: number);

    maybeNotifySetErrorCount(simMachineResult: SimMachineResult, oldValue: number, o: number, scope: NotificationScope);

    notifySetDowntimeMs(simMachineResult: SimMachineResult, oldValue: number, o: number);

    maybeNotifySetDowntimeMs(simMachineResult: SimMachineResult, oldValue: number, o: number, scope: NotificationScope);

    notifySetSimulatedDurationMs(simMachineResult: SimMachineResult, oldValue: number, o: number);

    maybeNotifySetSimulatedDurationMs(simMachineResult: SimMachineResult, oldValue: number, o: number, scope: NotificationScope);

    notifySetRealDurationMs(simMachineResult: SimMachineResult, oldValue: number, o: number);

    maybeNotifySetRealDurationMs(simMachineResult: SimMachineResult, oldValue: number, o: number, scope: NotificationScope);

    notifySetDuration(simMachineResult: SimMachineResult, oldValue: number, o: number);

    maybeNotifySetDuration(simMachineResult: SimMachineResult, oldValue: number, o: number, scope: NotificationScope);

    notifySetConsumption(simMachineResult: SimMachineResult, oldValue: number, o: number);

    maybeNotifySetConsumption(simMachineResult: SimMachineResult, oldValue: number, o: number, scope: NotificationScope);

    notifySetThroughput(simMachineResult: SimMachineResult, oldValue: number, o: number);

    maybeNotifySetThroughput(simMachineResult: SimMachineResult, oldValue: number, o: number, scope: NotificationScope);

    getScope(): NotificationScope;

    notifyBuild(simMachineResult: SimMachineResult);

    maybeNotifyBuild(simMachineResult: SimMachineResult, scope: NotificationScope);
}



import { SimMachineResult } from 'dtps/SimMachineResult';

