/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { DomainTypeFilter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class SimVacuumGripperFilter implements DomainTypeFilter {
    public test(type: string): boolean {
        return (type === ("dtps.commands.SimVacuumGripper_create")) || (type === ("dtps.commands.SimVacuumGripper_delete"));
    }

    constructor() {
    }
}
SimVacuumGripperFilter["__class"] = "dtps.commands.SimVacuumGripperFilter";
SimVacuumGripperFilter["__interfaces"] = ["umlp.backendrte.command.DomainTypeFilter"];




