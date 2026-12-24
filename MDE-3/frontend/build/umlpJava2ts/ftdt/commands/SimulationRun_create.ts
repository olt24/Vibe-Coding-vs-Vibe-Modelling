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

export class SimulationRun_create extends Command<void> {
    simulationRun: SimulationRun;

    public constructor(simulationRun: SimulationRun) {
        super("ftdt.commands.SimulationRun_create");
        if (this.simulationRun === undefined) { this.simulationRun = null; }
        this.simulationRun = simulationRun;
    }

    public async doAction(): Promise<StatusResult> {
        await FtdtManager.addWithScopeSimulationRun(this.simulationRun, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimulationRunAccessPolicy = new SimulationRunAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.simulationRun.getGemId()];
    }

    public getSimulationRun(): SimulationRun {
        return this.simulationRun;
    }
}
SimulationRun_create["__class"] = "ftdt.commands.SimulationRun_create";




import { SimulationRunAccessPolicy } from 'ftdt/SimulationRunAccessPolicy';


import { SimulationRun } from 'ftdt/SimulationRun';


import { FtdtManager } from 'ftdt/FtdtManager';

