import { ConnectorContext } from "@kaminrunde/fireside-utils";
import { State } from "../reducer";

/**
 * what the active connector reports about the editing context. Read anew
 * for every plugin api: a cms may only answer after it has connected
 */
export default function getConnectorContext(state: State): ConnectorContext {
  const connector = state.connector;
  try {
    return (connector && connector.getContext && connector.getContext()) || {};
  } catch (e) {
    console.error("connector.getContext failed:", e);
    return {};
  }
}
