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

export class SimulationService_create extends Command<void> {
    simulationService: SimulationService;

    public constructor(simulationService: SimulationService) {
        super("ftdt.commands.SimulationService_create");
        if (this.simulationService === undefined) { this.simulationService = null; }
        this.simulationService = simulationService;
    }

    public async doAction(): Promise<StatusResult> {
        FtdtManager.addWithScopeSimulationService(this.simulationService, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimulationServiceAccessPolicy = new SimulationServiceAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.simulationService.getGemId()];
    }

    public getSimulationService(): SimulationService {
        return this.simulationService;
    }
}
SimulationService_create["__class"] = "ftdt.commands.SimulationService_create";




import { SimulationServiceAccessPolicy } from 'ftdt/SimulationServiceAccessPolicy';


import { SimulationService } from 'ftdt/SimulationService';


import { FtdtManager } from 'ftdt/FtdtManager';

