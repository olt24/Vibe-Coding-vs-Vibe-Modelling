/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;
import java.util.Map;

/** Gives the JVM what the browser's {@code JSON.parse} gives {@link ConfigReader}. */
public class JvmConfigReader extends ConfigReader {

  private static final ObjectMapper MAPPER =
      new ObjectMapper().enable(DeserializationFeature.FAIL_ON_TRAILING_TOKENS);

  @Override
  public String[] readEntries(String text) {
    JsonNode value;
    try {
      value = MAPPER.readTree(text);
    } catch (JsonProcessingException e) {
      return null;
    }
    if (value == null || !value.isObject()) {
      return null;
    }
    List<String> entries = new ArrayList<>();
    for (Iterator<Map.Entry<String, JsonNode>> it = value.fields(); it.hasNext(); ) {
      Map.Entry<String, JsonNode> member = it.next();
      JsonNode node = member.getValue();
      entries.add(member.getKey());
      if (node.isNull()) {
        entries.add("null");
        entries.add("null");
      } else if (node.isTextual()) {
        entries.add("string");
        entries.add(node.textValue());
      } else if (node.isNumber()) {
        entries.add("number");
        // as JavaScript writes a number: 5.0 reads 5
        BigDecimal number = node.decimalValue().stripTrailingZeros();
        entries.add(number.toPlainString());
      } else if (node.isBoolean()) {
        entries.add("boolean");
        entries.add(node.asText());
      } else {
        entries.add("object");
        entries.add(node.toString());
      }
    }
    return entries.toArray(new String[0]);
  }
}
