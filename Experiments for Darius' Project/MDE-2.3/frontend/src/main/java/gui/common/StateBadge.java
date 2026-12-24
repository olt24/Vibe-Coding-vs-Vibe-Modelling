package gui.common;

import umlp.jsweet.extension.annotation.Component;

@Component
public class StateBadge extends StateBadgeTOP {

  @Override
  public Boolean isStopped(String state) {
    return "STOPPED".equals(state);
  }

  @Override
  public Boolean isRunning(String state) {
    return "RUNNING".equals(state);
  }

  @Override
  public Boolean isUninitializedIdle(String state) {
    return "UNINITIALIZED_IDLE".equals(state);
  }

  @Override
  public Boolean isInitializedIdle(String state) {
    return "INITIALIZED_IDLE".equals(state);
  }

  @Override
  public Boolean isUninitializedActive(String state) {
    return "UNINITIALIZED_ACTIVE".equals(state);
  }

  @Override
  public Boolean isInitializedActive(String state) {
    return "INITIALIZED_ACTIVE".equals(state);
  }

  @Override
  public Boolean isError(String state) {
    return "ERROR".equals(state);
  }
}
