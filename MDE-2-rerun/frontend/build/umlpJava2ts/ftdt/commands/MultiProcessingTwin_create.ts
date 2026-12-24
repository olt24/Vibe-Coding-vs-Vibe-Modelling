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

export class MultiProcessingTwin_create extends Command<void> {
    multiProcessingTwin: MultiProcessingTwin;

    public constructor(multiProcessingTwin: MultiProcessingTwin) {
        super("ftdt.commands.MultiProcessingTwin_create");
        if (this.multiProcessingTwin === undefined) { this.multiProcessingTwin = null; }
        this.multiProcessingTwin = multiProcessingTwin;
    }

    public async doAction(): Promise<StatusResult> {
        await FtdtManager.addWithScopeMultiProcessingTwin(this.multiProcessingTwin, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: MultiProcessingTwinAccessPolicy = new MultiProcessingTwinAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.multiProcessingTwin.getGemId()];
    }

    public getMultiProcessingTwin(): MultiProcessingTwin {
        return this.multiProcessingTwin;
    }
}
MultiProcessingTwin_create["__class"] = "ftdt.commands.MultiProcessingTwin_create";




import { MultiProcessingTwinAccessPolicy } from 'ftdt/MultiProcessingTwinAccessPolicy';


import { MultiProcessingTwin } from 'ftdt/MultiProcessingTwin';


import { FtdtManager } from 'ftdt/FtdtManager';

