/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;
import java.util.Map;

/**
 * What the browser's JSON.parse does for {@link JsonFlat}, on the JVM: the flat triples (key, kind,
 * text) of a JSON object, or null for a text that is not one. Tests use it where the browser would
 * call {@code JsonFlat.flatten}.
 */
public final class TestJson {

  private static final ObjectMapper MAPPER = new ObjectMapper();

  private TestJson() {
  }

  public static String[] flatten(String text) {
    JsonNode root;
    try {
      root = MAPPER.readTree(text);
    } catch (Exception e) {
      return null;
    }
    if (root == null || !root.isObject()) {
      return null;
    }
    List<String> out = new ArrayList<>();
    Iterator<Map.Entry<String, JsonNode>> fields = root.fields();
    while (fields.hasNext()) {
      Map.Entry<String, JsonNode> field = fields.next();
      JsonNode value = field.getValue();
      String kind = value.isNull() ? "null" : value.isTextual() ? "s" : value.isNumber() ? "n"
          : value.isBoolean() ? "b" : "o";
      // a number is written as JavaScript's String(x) writes it: 100 for 100.0, 1.5 for 1.5
      String shown = kind.equals("o") ? "" : kind.equals("n") ? number(value) : value.asText();
      out.add(field.getKey());
      out.add(kind);
      out.add(shown);
    }
    return out.toArray(new String[0]);
  }

  private static String number(JsonNode value) {
    if (value.isIntegralNumber()) {
      return value.asText();
    }
    double d = value.asDouble();
    return d == Math.rint(d) && Math.abs(d) < 1e21 ? String.valueOf((long) d) : String.valueOf(d);
  }
}
