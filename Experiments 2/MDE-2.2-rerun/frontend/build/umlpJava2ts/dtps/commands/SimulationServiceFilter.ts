/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { DomainTypeFilter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class SimulationServiceFilter implements DomainTypeFilter {
    public test(type: string): boolean {
        return (type === ("dtps.commands.SimulationService_create")) || (type === ("dtps.commands.SimulationService_delete"));
    }

    constructor() {
    }
}
SimulationServiceFilter["__class"] = "dtps.commands.SimulationServiceFilter";
SimulationServiceFilter["__interfaces"] = ["umlp.backendrte.command.DomainTypeFilter"];




