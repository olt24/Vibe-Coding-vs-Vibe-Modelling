package ftdt.sim;

import jsweet.lang.Erased;

import java.util.List;

/** A persistence that tells the IDs of the stored runs itself, as one without DAOs has to. */
@Erased
public interface RunIdSource {

  List<Long> allRunIds();
}
