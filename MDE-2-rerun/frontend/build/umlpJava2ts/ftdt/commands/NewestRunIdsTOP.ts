/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { ListResult } from '@umlp/commonj2ts';
import { GeneralErrorCollector } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { Request } from '@umlp/commonj2ts';
import { LogUtil } from '@umlp/commonj2ts';

export abstract class NewestRunIdsTOP extends Request<number> {
    count: number;

    public constructor(count: number) {
        super("ftdt.commands.NewestRunIds");
        if (this.count === undefined) { this.count = 0; }
        this.count = count;
    }

    public getCount(): number {
        return this.count;
    }

    public abstract doAction(): Promise<ListResult<number, IUMLPList<number>>>;

    replySuccess(list: IUMLPList<number>): ListResult<number, IUMLPList<number>> {
        return ListResult.of<any, any>(this.getId(), list, "java.lang.Long");
    }

    replyFail(): ListResult<number, IUMLPList<number>> {
        return ListResult.error<any, any>(this.getId(), "java.lang.Long");
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        return true;
    }
}
NewestRunIdsTOP["__class"] = "ftdt.commands.NewestRunIdsTOP";



