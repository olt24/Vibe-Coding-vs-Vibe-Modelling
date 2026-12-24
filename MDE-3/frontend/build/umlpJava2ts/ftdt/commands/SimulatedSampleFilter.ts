/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { DomainTypeFilter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class SimulatedSampleFilter implements DomainTypeFilter {
    public test(type: string): boolean {
        return (type === ("ftdt.commands.SimulatedSample_create")) || (type === ("ftdt.commands.SimulatedSample_delete"));
    }

    constructor() {
    }
}
SimulatedSampleFilter["__class"] = "ftdt.commands.SimulatedSampleFilter";
SimulatedSampleFilter["__interfaces"] = ["umlp.backendrte.command.DomainTypeFilter"];




