package dtps.replay;

import java.util.List;

/**
 * @param messages     the messages in recorded order
 * @param loopGapNanos pause between two passes: the sixth field of the first line
 */
public record Recording(List<RecordedMessage> messages, long loopGapNanos) {
}
