/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { DomainTypeFilter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class ScheduleFilter implements DomainTypeFilter {
    public test(type: string): boolean {
        return (type === ("dtps.commands.Schedule_create")) || (type === ("dtps.commands.Schedule_delete"));
    }

    constructor() {
    }
}
ScheduleFilter["__class"] = "dtps.commands.ScheduleFilter";
ScheduleFilter["__interfaces"] = ["umlp.backendrte.command.DomainTypeFilter"];




