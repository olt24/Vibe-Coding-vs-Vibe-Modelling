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

export class VacuumGripperTwin_create extends Command<void> {
    vacuumGripperTwin: VacuumGripperTwin;

    public constructor(vacuumGripperTwin: VacuumGripperTwin) {
        super("ftdt.commands.VacuumGripperTwin_create");
        if (this.vacuumGripperTwin === undefined) { this.vacuumGripperTwin = null; }
        this.vacuumGripperTwin = vacuumGripperTwin;
    }

    public async doAction(): Promise<StatusResult> {
        await FtdtManager.addWithScopeVacuumGripperTwin(this.vacuumGripperTwin, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: VacuumGripperTwinAccessPolicy = new VacuumGripperTwinAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.vacuumGripperTwin.getGemId()];
    }

    public getVacuumGripperTwin(): VacuumGripperTwin {
        return this.vacuumGripperTwin;
    }
}
VacuumGripperTwin_create["__class"] = "ftdt.commands.VacuumGripperTwin_create";




import { VacuumGripperTwinAccessPolicy } from 'ftdt/VacuumGripperTwinAccessPolicy';


import { VacuumGripperTwin } from 'ftdt/VacuumGripperTwin';


import { FtdtManager } from 'ftdt/FtdtManager';

