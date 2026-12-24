/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { QueryBuilderMap } from '@umlp/commonj2ts';

export class FtdtQueryBuilderMap extends QueryBuilderMap {
    public constructor() {
        super();
        /* put */this.map.set("SortingLineTwin", new SortingLineTwinQueryBuilder());
        /* put */this.map.set("VacuumGripperTwin", new VacuumGripperTwinQueryBuilder());
        /* put */this.map.set("ConveyorBeltTwin", new ConveyorBeltTwinQueryBuilder());
        /* put */this.map.set("MultiProcessingTwin", new MultiProcessingTwinQueryBuilder());
        /* put */this.map.set("HighBayTwin", new HighBayTwinQueryBuilder());
        /* put */this.map.set("SortingLineSnapshot", new SortingLineSnapshotQueryBuilder());
        /* put */this.map.set("VacuumGripperSnapshot", new VacuumGripperSnapshotQueryBuilder());
        /* put */this.map.set("ConveyorBeltSnapshot", new ConveyorBeltSnapshotQueryBuilder());
        /* put */this.map.set("MultiProcessingSnapshot", new MultiProcessingSnapshotQueryBuilder());
        /* put */this.map.set("HighBaySnapshot", new HighBaySnapshotQueryBuilder());
        /* put */this.map.set("ActivitySample", new ActivitySampleQueryBuilder());
        /* put */this.map.set("SimulationRun", new SimulationRunQueryBuilder());
        /* put */this.map.set("SimulationParameters", new SimulationParametersQueryBuilder());
        /* put */this.map.set("MachineResult", new MachineResultQueryBuilder());
        /* put */this.map.set("SimPackage", new SimPackageQueryBuilder());
        /* put */this.map.set("SimulatedTwin", new SimulatedTwinQueryBuilder());
        /* put */this.map.set("SimulatedActivitySample", new SimulatedActivitySampleQueryBuilder());
        /* put */this.map.set("OptimizationRequest", new OptimizationRequestQueryBuilder());
        /* put */this.map.set("Suggestion", new SuggestionQueryBuilder());
        /* put */this.map.set("OptimizationService", new OptimizationServiceQueryBuilder());
        /* put */this.map.set("SimulationService", new SimulationServiceQueryBuilder());
    }

    public static init() {
        QueryBuilderMap.instance = new FtdtQueryBuilderMap();
    }
}
FtdtQueryBuilderMap["__class"] = "ftdt.FtdtQueryBuilderMap";



