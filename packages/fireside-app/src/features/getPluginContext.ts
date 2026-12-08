import store from "store";
import getConnectorContext from "modules/connector/utils/getConnectorContext";

/**
 * the `context` every plugin api carries. Not kept in redux: the connector
 * is asked each time, since a cms may only answer once it has connected
 */
export default function getPluginContext() {
  return getConnectorContext(store.getState().connector);
}
