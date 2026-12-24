package gui;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import gui.logic.RunConfigFile;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

/** The reader of configuration files with a JVM parser in the place of the browser's {@code JSON.parse}. */
public class JvmRunConfigFile extends RunConfigFile {

  private static final ObjectMapper MAPPER = new ObjectMapper().enable(DeserializationFeature.FAIL_ON_TRAILING_TOKENS);

  @Override
  protected List<String> members(String text) {
    JsonNode parsed;
    try {
      parsed = MAPPER.readValue(text, JsonNode.class);
    } catch (JsonProcessingException e) {
      return new ArrayList<>();
    }
    if (parsed == null || !parsed.isObject()) {
      return new ArrayList<>();
    }
    List<String> members = new ArrayList<>();
    members.add(OBJECT);
    parsed.fields().forEachRemaining(field -> {
      JsonNode value = field.getValue();
      members.add(field.getKey());
      members.add(type(value));
      members.add(value.isNumber() ? number(value.decimalValue()) : value.asText());
    });
    return members;
  }

  private static String type(JsonNode value) {
    if (value.isTextual()) {
      return "string";
    }
    if (value.isNumber()) {
      return "number";
    }
    if (value.isBoolean()) {
      return "boolean";
    }
    return value.isNull() ? "null" : "object";
  }

  /** As JavaScript writes numbers of the ranges that matter here: whole ones without a fraction. */
  private static String number(BigDecimal value) {
    return value.stripTrailingZeros().toPlainString();
  }
}
