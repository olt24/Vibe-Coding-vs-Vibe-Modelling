/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { DomainTypeFilter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class MonitoringHighBayFilter implements DomainTypeFilter {
    public test(type: string): boolean {
        return (type === ("dtps.commands.MonitoringHighBay_create")) || (type === ("dtps.commands.MonitoringHighBay_delete"));
    }

    constructor() {
    }
}
MonitoringHighBayFilter["__class"] = "dtps.commands.MonitoringHighBayFilter";
MonitoringHighBayFilter["__interfaces"] = ["umlp.backendrte.command.DomainTypeFilter"];




