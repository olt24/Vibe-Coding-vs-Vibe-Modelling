/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { QueryBuilderMap } from '@umlp/commonj2ts';

export class DtpsQueryBuilderMap extends QueryBuilderMap {
    public constructor() {
        super();
        /* put */this.map.set("GlobalStats", new GlobalStatsQueryBuilder());
        /* put */this.map.set("MonitoringSortingLine", new MonitoringSortingLineQueryBuilder());
        /* put */this.map.set("MonitoringVacuumGripper", new MonitoringVacuumGripperQueryBuilder());
        /* put */this.map.set("MonitoringConveyorBelt", new MonitoringConveyorBeltQueryBuilder());
        /* put */this.map.set("MonitoringMultiProcessing", new MonitoringMultiProcessingQueryBuilder());
        /* put */this.map.set("MonitoringHighBay", new MonitoringHighBayQueryBuilder());
        /* put */this.map.set("Simulation", new SimulationQueryBuilder());
        /* put */this.map.set("SimConfig", new SimConfigQueryBuilder());
        /* put */this.map.set("SimSortingLine", new SimSortingLineQueryBuilder());
        /* put */this.map.set("SimVacuumGripper", new SimVacuumGripperQueryBuilder());
        /* put */this.map.set("SimConveyorBelt", new SimConveyorBeltQueryBuilder());
        /* put */this.map.set("SimMultiProcessing", new SimMultiProcessingQueryBuilder());
        /* put */this.map.set("SimHighBay", new SimHighBayQueryBuilder());
        /* put */this.map.set("SimMachineResult", new SimMachineResultQueryBuilder());
        /* put */this.map.set("Schedule", new ScheduleQueryBuilder());
        /* put */this.map.set("SchedulingService", new SchedulingServiceQueryBuilder());
        /* put */this.map.set("SimulationService", new SimulationServiceQueryBuilder());
    }

    public static init() {
        QueryBuilderMap.instance = new DtpsQueryBuilderMap();
    }
}
DtpsQueryBuilderMap["__class"] = "dtps.DtpsQueryBuilderMap";



