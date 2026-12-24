/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface OptimizationServiceObserver {
    notifySetLastRequestId(optimizationService: OptimizationService, oldValue: number, o: number);

    maybeNotifySetLastRequestId(optimizationService: OptimizationService, oldValue: number, o: number, scope: NotificationScope);

    getScope(): NotificationScope;

    notifyBuild(optimizationService: OptimizationService);

    maybeNotifyBuild(optimizationService: OptimizationService, scope: NotificationScope);
}



import { OptimizationService } from 'ftdt/OptimizationService';

