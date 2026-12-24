/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface SuggestionObserver {
    notifySetGoal(suggestion: Suggestion, oldValue: Goal, o: Goal);

    maybeNotifySetGoal(suggestion: Suggestion, oldValue: Goal, o: Goal, scope: NotificationScope);

    notifySetSimulationDays(suggestion: Suggestion, oldValue: number, o: number);

    maybeNotifySetSimulationDays(suggestion: Suggestion, oldValue: number, o: number, scope: NotificationScope);

    notifySetSimulationHours(suggestion: Suggestion, oldValue: number, o: number);

    maybeNotifySetSimulationHours(suggestion: Suggestion, oldValue: number, o: number, scope: NotificationScope);

    notifySetSimulationMinutes(suggestion: Suggestion, oldValue: number, o: number);

    maybeNotifySetSimulationMinutes(suggestion: Suggestion, oldValue: number, o: number, scope: NotificationScope);

    notifySetSpeedMultiplier(suggestion: Suggestion, oldValue: number, o: number);

    maybeNotifySetSpeedMultiplier(suggestion: Suggestion, oldValue: number, o: number, scope: NotificationScope);

    notifySetPackageGenerationInterval(suggestion: Suggestion, oldValue: number, o: number);

    maybeNotifySetPackageGenerationInterval(suggestion: Suggestion, oldValue: number, o: number, scope: NotificationScope);

    notifyAddMachinePowerMultipliers(suggestion: Suggestion, arg: number, indexInList: number);

    maybeNotifyAddMachinePowerMultipliers(suggestion: Suggestion, arg: number, indexInList: number, scope: NotificationScope);

    notifyRemoveMachinePowerMultipliers(suggestion: Suggestion, arg: number, idx: number);

    maybeNotifyRemoveMachinePowerMultipliers(suggestion: Suggestion, arg: number, idx: number, scope: NotificationScope);

    notifySetMachinePowerMultipliers(suggestion: Suggestion, oldValue: IUMLPList<number>, o: IUMLPList<number>);

    maybeNotifySetMachinePowerMultipliers(suggestion: Suggestion, oldValue: IUMLPList<number>, o: IUMLPList<number>, scope: NotificationScope);

    notifySetRequestId(suggestion: Suggestion, oldValue: number, o: number);

    maybeNotifySetRequestId(suggestion: Suggestion, oldValue: number, o: number, scope: NotificationScope);

    getScope(): NotificationScope;

    notifyBuild(suggestion: Suggestion);

    maybeNotifyBuild(suggestion: Suggestion, scope: NotificationScope);
}



import { Suggestion } from 'ftdt/Suggestion';


import { Goal } from 'ftdt/Goal';

