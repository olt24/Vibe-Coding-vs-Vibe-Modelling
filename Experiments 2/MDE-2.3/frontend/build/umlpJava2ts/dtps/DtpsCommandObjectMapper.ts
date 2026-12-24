/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandObjectMapper } from '@umlp/commonj2ts';
import { CommandResult } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class DtpsCommandObjectMapper extends CommandObjectMapper {
    commandDeSer: DtpsCommandDeSer;

    resultDeSer: DtpsCommandResultDeSer;

    public static init() {
        CommandObjectMapper.instance = new DtpsCommandObjectMapper();
    }

    async _serializeCommand(command: Command<any>): Promise<(string | null)> {
        return await this.commandDeSer.serialize(command);
    }

    async _deserializeCommand(cmdStr: string): Promise<(Command<any> | null)> {
        return /* or */((v, get) => v == null ? (get)() : v)((await this.commandDeSer.deserialize<any>(cmdStr)), () => {
            const jsonObject: any = JSON.parse(cmdStr);
            if (/* hasStringMember */(typeof jsonObject["commandType"] == "string")){
                Log.info("Cannot find deSer for commandType " + /* getStringMember */jsonObject["commandType"], /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
            } else {
                Log.info("Cannot find deSer for unknown command format", /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
            }
            return null;
        });
    }

    public async _serializeResponse(result: CommandResult<any>): Promise<(string | null)> {
        return this.resultDeSer.optSerialize(result);
    }

    async _deserializeResponse(responseStr: string): Promise<(CommandResult<any> | null)> {
        return await this.resultDeSer.deserialize(responseStr);
    }

    constructor() {
        super();
        this.commandDeSer = new DtpsCommandDeSer();
        this.resultDeSer = new DtpsCommandResultDeSer();
    }
}
DtpsCommandObjectMapper["__class"] = "dtps.DtpsCommandObjectMapper";




import { DtpsCommandResultDeSer } from 'dtps/DtpsCommandResultDeSer';


import { DtpsCommandDeSer } from 'dtps/DtpsCommandDeSer';

