/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';
import { ValidationResult } from '@umlp/commonj2ts';
import { GeneralErrorCollector } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { LogUtil } from '@umlp/commonj2ts';

export class SimPackage_setColour extends Command<void> {
    gemId: number;

    colour: Colour;

    public constructor(gemId: number, colour: Colour) {
        super("ftdt.commands.SimPackage_setColour");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.colour === undefined) { this.colour = null; }
        this.gemId = gemId;
        this.colour = colour;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_colour to " + this.colour + " on simPackage " + this.gemId, LogUtil.getLoggerName());
        const simPackageOpt: (SimPackage | null) = await FtdtManager.simPackageOpt(this.gemId);
        if ((simPackageOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simPackageOpt).setColour$ftdt_Colour$umlp_backendrte_common_NotificationScope(this.colour, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimPackageAccessPolicy = new SimPackageAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getColour(): Colour {
        return this.colour;
    }
}
SimPackage_setColour["__class"] = "ftdt.commands.SimPackage_setColour";




import { SimPackageAccessPolicy } from 'ftdt/SimPackageAccessPolicy';


import { SimPackage } from 'ftdt/SimPackage';


import { FtdtManager } from 'ftdt/FtdtManager';


import { Colour } from 'ftdt/Colour';

