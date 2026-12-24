/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
/**
 * The single in-memory twin state of the backend and the processor that feeds it.
 * @class
 */
export class IngestionConfiguration {
    public twinState(): TwinState {
        return new TwinState();
    }

    public messageProcessor(twinState: TwinState): MessageProcessor {
        return new MessageProcessor(twinState);
    }
}
IngestionConfiguration["__class"] = "ftdt.service.IngestionConfiguration";




import { TwinState } from 'ftdt/ingest/TwinState';


import { MessageProcessor } from 'ftdt/ingest/MessageProcessor';

