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

export class SimulatedTwin_create extends Command<void> {
    simulatedTwin: SimulatedTwin;

    public constructor(simulatedTwin: SimulatedTwin) {
        super("ftdt.commands.SimulatedTwin_create");
        if (this.simulatedTwin === undefined) { this.simulatedTwin = null; }
        this.simulatedTwin = simulatedTwin;
    }

    public async doAction(): Promise<StatusResult> {
        await FtdtManager.addWithScopeSimulatedTwin(this.simulatedTwin, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimulatedTwinAccessPolicy = new SimulatedTwinAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.simulatedTwin.getGemId()];
    }

    public getSimulatedTwin(): SimulatedTwin {
        return this.simulatedTwin;
    }
}
SimulatedTwin_create["__class"] = "ftdt.commands.SimulatedTwin_create";




import { SimulatedTwinAccessPolicy } from 'ftdt/SimulatedTwinAccessPolicy';


import { SimulatedTwin } from 'ftdt/SimulatedTwin';


import { FtdtManager } from 'ftdt/FtdtManager';

