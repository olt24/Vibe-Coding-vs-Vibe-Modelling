/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface SimulationServiceObserver {
    notifySetRunActive(simulationService: SimulationService, oldValue: boolean, o: boolean);

    maybeNotifySetRunActive(simulationService: SimulationService, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetActiveRunId(simulationService: SimulationService, oldValue: number, o: number);

    maybeNotifySetActiveRunId(simulationService: SimulationService, oldValue: number, o: number, scope: NotificationScope);

    notifySetStatusMessage(simulationService: SimulationService, oldValue: string, o: string);

    maybeNotifySetStatusMessage(simulationService: SimulationService, oldValue: string, o: string, scope: NotificationScope);

    notifySetElapsedSimSeconds(simulationService: SimulationService, oldValue: number, o: number);

    maybeNotifySetElapsedSimSeconds(simulationService: SimulationService, oldValue: number, o: number, scope: NotificationScope);

    notifySetTotalSimSeconds(simulationService: SimulationService, oldValue: number, o: number);

    maybeNotifySetTotalSimSeconds(simulationService: SimulationService, oldValue: number, o: number, scope: NotificationScope);

    notifySetExpectedPackages(simulationService: SimulationService, oldValue: number, o: number);

    maybeNotifySetExpectedPackages(simulationService: SimulationService, oldValue: number, o: number, scope: NotificationScope);

    notifySetGeneratedPackages(simulationService: SimulationService, oldValue: number, o: number);

    maybeNotifySetGeneratedPackages(simulationService: SimulationService, oldValue: number, o: number, scope: NotificationScope);

    notifySetCompletedPackages(simulationService: SimulationService, oldValue: number, o: number);

    maybeNotifySetCompletedPackages(simulationService: SimulationService, oldValue: number, o: number, scope: NotificationScope);

    notifySetOverheatingEvents(simulationService: SimulationService, oldValue: number, o: number);

    maybeNotifySetOverheatingEvents(simulationService: SimulationService, oldValue: number, o: number, scope: NotificationScope);

    notifySetPackagesRed(simulationService: SimulationService, oldValue: number, o: number);

    maybeNotifySetPackagesRed(simulationService: SimulationService, oldValue: number, o: number, scope: NotificationScope);

    notifySetPackagesBlue(simulationService: SimulationService, oldValue: number, o: number);

    maybeNotifySetPackagesBlue(simulationService: SimulationService, oldValue: number, o: number, scope: NotificationScope);

    notifySetPackagesWhite(simulationService: SimulationService, oldValue: number, o: number);

    maybeNotifySetPackagesWhite(simulationService: SimulationService, oldValue: number, o: number, scope: NotificationScope);

    notifySetAverageLeadTimeSeconds(simulationService: SimulationService, oldValue: number, o: number);

    maybeNotifySetAverageLeadTimeSeconds(simulationService: SimulationService, oldValue: number, o: number, scope: NotificationScope);

    notifySetRealThroughput(simulationService: SimulationService, oldValue: number, o: number);

    maybeNotifySetRealThroughput(simulationService: SimulationService, oldValue: number, o: number, scope: NotificationScope);

    notifySetLastEndedRunId(simulationService: SimulationService, oldValue: number, o: number);

    maybeNotifySetLastEndedRunId(simulationService: SimulationService, oldValue: number, o: number, scope: NotificationScope);

    getScope(): NotificationScope;

    notifyBuild(simulationService: SimulationService);

    maybeNotifyBuild(simulationService: SimulationService, scope: NotificationScope);
}



import { SimulationService } from 'ftdt/SimulationService';

