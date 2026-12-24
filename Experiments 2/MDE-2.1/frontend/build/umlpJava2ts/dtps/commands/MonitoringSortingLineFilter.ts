/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { DomainTypeFilter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class MonitoringSortingLineFilter implements DomainTypeFilter {
    public test(type: string): boolean {
        return (type === ("dtps.commands.MonitoringSortingLine_create")) || (type === ("dtps.commands.MonitoringSortingLine_delete"));
    }

    constructor() {
    }
}
MonitoringSortingLineFilter["__class"] = "dtps.commands.MonitoringSortingLineFilter";
MonitoringSortingLineFilter["__interfaces"] = ["umlp.backendrte.command.DomainTypeFilter"];




