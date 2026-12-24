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

export class SimulationParameters_create extends Command<void> {
    simulationParameters: SimulationParameters;

    public constructor(simulationParameters: SimulationParameters) {
        super("ftdt.commands.SimulationParameters_create");
        if (this.simulationParameters === undefined) { this.simulationParameters = null; }
        this.simulationParameters = simulationParameters;
    }

    public async doAction(): Promise<StatusResult> {
        await FtdtManager.addWithScopeSimulationParameters(this.simulationParameters, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimulationParametersAccessPolicy = new SimulationParametersAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.simulationParameters.getGemId()];
    }

    public getSimulationParameters(): SimulationParameters {
        return this.simulationParameters;
    }
}
SimulationParameters_create["__class"] = "ftdt.commands.SimulationParameters_create";




import { SimulationParametersAccessPolicy } from 'ftdt/SimulationParametersAccessPolicy';


import { SimulationParameters } from 'ftdt/SimulationParameters';


import { FtdtManager } from 'ftdt/FtdtManager';

