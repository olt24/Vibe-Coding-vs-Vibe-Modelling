/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

/**
 * The browser's JSON.parse for a configuration file, reduced to what {@link SimulationConfigFile}
 * reads: the flat list of triples (key, kind, text) of a JSON object, or null when the text is not
 * one. In the browser the body of the method is the code of its annotation; on the JVM it returns
 * null, and tests give the pages a parser of their own.
 */
public class JsonFlat {

  @jsweet.lang.Replace("try { const v: any = JSON.parse(text); "
      + "if (v === null || typeof v !== 'object' || Array.isArray(v)) { return null; } "
      + "const out: string[] = []; for (const k of Object.keys(v)) { const x: any = v[k]; "
      + "const kind: string = x === null ? 'null' : typeof x === 'string' ? 's' : typeof x === 'number' ? 'n' "
      + ": typeof x === 'boolean' ? 'b' : 'o'; out.push(k, kind, kind === 'o' ? '' : String(x)); } "
      + "return out; } catch (e) { return null; }")
  public static String[] flatten(String text) {
    return null;
  }
}
