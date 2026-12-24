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

export class OptimizationRequest_create extends Command<void> {
    optimizationRequest: OptimizationRequest;

    public constructor(optimizationRequest: OptimizationRequest) {
        super("ftdt.commands.OptimizationRequest_create");
        if (this.optimizationRequest === undefined) { this.optimizationRequest = null; }
        this.optimizationRequest = optimizationRequest;
    }

    public async doAction(): Promise<StatusResult> {
        await FtdtManager.addWithScopeOptimizationRequest(this.optimizationRequest, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: OptimizationRequestAccessPolicy = new OptimizationRequestAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.optimizationRequest.getGemId()];
    }

    public getOptimizationRequest(): OptimizationRequest {
        return this.optimizationRequest;
    }
}
OptimizationRequest_create["__class"] = "ftdt.commands.OptimizationRequest_create";




import { OptimizationRequestAccessPolicy } from 'ftdt/OptimizationRequestAccessPolicy';


import { OptimizationRequest } from 'ftdt/OptimizationRequest';


import { FtdtManager } from 'ftdt/FtdtManager';

