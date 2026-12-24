/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface GlobalStatsErrorObserver {
    notifyHealthScoreInvalid(globalStats: GlobalStats, msg: string);

    notifyTotalCo2EmissionsInvalid(globalStats: GlobalStats, msg: string);

    notifyTotalEnergyConsumptionInvalid(globalStats: GlobalStats, msg: string);
}



import { GlobalStats } from 'dtps/GlobalStats';

