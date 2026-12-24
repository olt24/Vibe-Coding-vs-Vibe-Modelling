/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';
import { GeneralErrorCollector } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { Request } from '@umlp/commonj2ts';
import { LogUtil } from '@umlp/commonj2ts';

export abstract class DiscardRequestTOP extends Request<void> {
    requestId: number;

    public constructor(requestId: number) {
        super("ftdt.commands.DiscardRequest");
        if (this.requestId === undefined) { this.requestId = 0; }
        this.requestId = requestId;
    }

    public getRequestId(): number {
        return this.requestId;
    }

    public abstract doAction(): Promise<StatusResult>;

    replySuccess(): StatusResult {
        return StatusResult.ok(this.getId());
    }

    replyFail(): StatusResult {
        return StatusResult.error(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        return true;
    }
}
DiscardRequestTOP["__class"] = "ftdt.commands.DiscardRequestTOP";



