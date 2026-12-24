/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
/**
 * Where replayed messages go.
 * @class
 */
export interface MessageSink {
    /**
     * Publishes one message, waiting as long as the destination is unavailable.
     * 
     * @return {boolean} true if the replay was interrupted by an unavailable destination, so that the spacing
     * has to resume from now
     * @param {RecordedMessage} message
     */
    publish(message: RecordedMessage): boolean;
}



import { RecordedMessage } from 'ftdt/replay/RecordedMessage';

