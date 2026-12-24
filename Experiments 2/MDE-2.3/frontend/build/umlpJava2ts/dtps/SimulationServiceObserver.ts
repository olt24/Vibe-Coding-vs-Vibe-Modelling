/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface SimulationServiceObserver {
    getScope(): NotificationScope;

    notifyBuild(simulationService: SimulationService);

    maybeNotifyBuild(simulationService: SimulationService, scope: NotificationScope);
}



import { SimulationService } from 'dtps/SimulationService';

