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

export class ConveyorBeltTwin_create extends Command<void> {
    conveyorBeltTwin: ConveyorBeltTwin;

    public constructor(conveyorBeltTwin: ConveyorBeltTwin) {
        super("ftdt.commands.ConveyorBeltTwin_create");
        if (this.conveyorBeltTwin === undefined) { this.conveyorBeltTwin = null; }
        this.conveyorBeltTwin = conveyorBeltTwin;
    }

    public async doAction(): Promise<StatusResult> {
        await FtdtManager.addWithScopeConveyorBeltTwin(this.conveyorBeltTwin, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: ConveyorBeltTwinAccessPolicy = new ConveyorBeltTwinAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.conveyorBeltTwin.getGemId()];
    }

    public getConveyorBeltTwin(): ConveyorBeltTwin {
        return this.conveyorBeltTwin;
    }
}
ConveyorBeltTwin_create["__class"] = "ftdt.commands.ConveyorBeltTwin_create";




import { FtdtManager } from 'ftdt/FtdtManager';


import { ConveyorBeltTwinAccessPolicy } from 'ftdt/ConveyorBeltTwinAccessPolicy';


import { ConveyorBeltTwin } from 'ftdt/ConveyorBeltTwin';

