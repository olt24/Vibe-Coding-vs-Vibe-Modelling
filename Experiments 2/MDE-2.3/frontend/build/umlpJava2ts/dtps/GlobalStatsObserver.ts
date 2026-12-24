/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface GlobalStatsObserver {
    notifySetHealthScore(globalStats: GlobalStats, oldValue: number, o: number);

    maybeNotifySetHealthScore(globalStats: GlobalStats, oldValue: number, o: number, scope: NotificationScope);

    notifySetTotalCo2Emissions(globalStats: GlobalStats, oldValue: number, o: number);

    maybeNotifySetTotalCo2Emissions(globalStats: GlobalStats, oldValue: number, o: number, scope: NotificationScope);

    notifySetTotalEnergyConsumption(globalStats: GlobalStats, oldValue: number, o: number);

    maybeNotifySetTotalEnergyConsumption(globalStats: GlobalStats, oldValue: number, o: number, scope: NotificationScope);

    getScope(): NotificationScope;

    notifyBuild(globalStats: GlobalStats);

    maybeNotifyBuild(globalStats: GlobalStats, scope: NotificationScope);
}



import { GlobalStats } from 'dtps/GlobalStats';

