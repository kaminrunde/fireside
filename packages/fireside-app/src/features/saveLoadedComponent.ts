import store from "store";
import * as components from "modules/components";
import { runComponentSaveCallbacks } from "./exportedPluginActions/runInsertCallbacks";

/**
 * Saves what storybook reports for the component that is currently open:
 * updates the loaded component or adds a new one. Plugins that registered
 * `onComponentSave` see the component first and may change it or wait for
 * the user, so this resolves later than the click that triggered it
 */
export default async function saveLoadedComponent(
  component: components.t.Component | null
) {
  const getLoaded = () => {
    const state = store.getState().components;
    return components.s.isLoadingComponent(state)
      ? components.s.getLoadedComponent(state)
      : null;
  };
  const prev = getLoaded();
  const wasOpen = components.s.isLoadingComponent(store.getState().components);
  const next = component
    ? await runComponentSaveCallbacks(component, prev || null)
    : component;

  // the session may have been closed while a plugin was waiting for the user
  const loaded = getLoaded();
  const isOpen = () =>
    components.s.isLoadingComponent(store.getState().components);
  if (wasOpen && !isOpen()) return;
  if ((prev && prev.id) !== (loaded && loaded.id)) return;

  store.dispatch(
    loaded
      ? components.a.updateComponent(loaded.id, next)
      : components.a.add(next)
  );
}
