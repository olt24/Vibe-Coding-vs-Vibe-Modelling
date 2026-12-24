/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface OptimizationRequestObserver {
    notifySetRunId(optimizationRequest: OptimizationRequest, oldValue: number, o: number);

    maybeNotifySetRunId(optimizationRequest: OptimizationRequest, oldValue: number, o: number, scope: NotificationScope);

    notifySetFixG(optimizationRequest: OptimizationRequest, oldValue: boolean, o: boolean);

    maybeNotifySetFixG(optimizationRequest: OptimizationRequest, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetFixMSortingLine01(optimizationRequest: OptimizationRequest, oldValue: boolean, o: boolean);

    maybeNotifySetFixMSortingLine01(optimizationRequest: OptimizationRequest, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetFixMVacuumGripper02(optimizationRequest: OptimizationRequest, oldValue: boolean, o: boolean);

    maybeNotifySetFixMVacuumGripper02(optimizationRequest: OptimizationRequest, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetFixMConveyorBelt01(optimizationRequest: OptimizationRequest, oldValue: boolean, o: boolean);

    maybeNotifySetFixMConveyorBelt01(optimizationRequest: OptimizationRequest, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetFixMVacuumGripper01(optimizationRequest: OptimizationRequest, oldValue: boolean, o: boolean);

    maybeNotifySetFixMVacuumGripper01(optimizationRequest: OptimizationRequest, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetFixMMultiProcessing01(optimizationRequest: OptimizationRequest, oldValue: boolean, o: boolean);

    maybeNotifySetFixMMultiProcessing01(optimizationRequest: OptimizationRequest, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetFixMHighBay01(optimizationRequest: OptimizationRequest, oldValue: boolean, o: boolean);

    maybeNotifySetFixMHighBay01(optimizationRequest: OptimizationRequest, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifyAddSuggestions(optimizationRequest: OptimizationRequest, arg: number, indexInList: number);

    maybeNotifyAddSuggestions(optimizationRequest: OptimizationRequest, arg: number, indexInList: number, scope: NotificationScope);

    notifyRemoveSuggestions(optimizationRequest: OptimizationRequest, arg: number, idx: number);

    maybeNotifyRemoveSuggestions(optimizationRequest: OptimizationRequest, arg: number, idx: number, scope: NotificationScope);

    notifySetSuggestions(optimizationRequest: OptimizationRequest, idx: number, oldValue: number, o: number);

    maybeNotifySetSuggestions(optimizationRequest: OptimizationRequest, idx: number, oldValue: number, o: number, scope: NotificationScope);

    getScope(): NotificationScope;

    notifyBuild(optimizationRequest: OptimizationRequest);

    maybeNotifyBuild(optimizationRequest: OptimizationRequest, scope: NotificationScope);
}



import { OptimizationRequest } from 'ftdt/OptimizationRequest';


import { Suggestion } from 'ftdt/Suggestion';

