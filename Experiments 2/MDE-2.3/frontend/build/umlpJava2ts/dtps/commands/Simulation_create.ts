/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';
import { ValidationResult } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { ValidationMessage } from '@umlp/commonj2ts';
import { ValidationStatus } from '@umlp/commonj2ts';

export class Simulation_create extends Command<void> {
    simulation: Simulation;

    public constructor(simulation: Simulation) {
        super("dtps.commands.Simulation_create");
        if (this.simulation === undefined) { this.simulation = null; }
        this.simulation = simulation;
    }

    public async doAction(): Promise<StatusResult> {
        await DtpsManager.addWithScopeSimulation(this.simulation, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimulationAccessPolicy = new SimulationAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.simulation.getGemId()];
    }

    public getSimulation(): Simulation {
        return this.simulation;
    }
}
Simulation_create["__class"] = "dtps.commands.Simulation_create";




import { SimulationAccessPolicy } from 'dtps/SimulationAccessPolicy';


import { Simulation } from 'dtps/Simulation';


import { DtpsManager } from 'dtps/DtpsManager';

