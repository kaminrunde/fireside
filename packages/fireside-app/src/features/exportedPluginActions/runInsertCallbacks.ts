import {
  Component,
  RawStory,
  OnComponentInsertAPI,
  OnComponentSaveAPI,
  OnStoryInsertAPI,
  PluginAPI,
} from "@kaminrunde/fireside-utils";
import store from "store";
import * as plugins from "modules/plugins";
import * as connector from "modules/connector";
import getPluginContext from "features/getPluginContext";

const createApi = (key: string): PluginAPI<any> => {
  const state = store.getState();
  return {
    state: plugins.s.getState(state.plugins, key),
    setState: (pluginState: any) => {
      store.dispatch(plugins.a.setState(key, pluginState));
    },
    story:
      connector.s.getStory(state.connector) ||
      plugins.s.getStoryWithoutPlugins(state.plugins),
    context: getPluginContext(),
  };
};

/**
 * Hands the value to every callback in plugin order, each one sees what the
 * previous one returned. A callback that returns nothing or throws leaves the
 * value as it is: a broken plugin must not swallow what the user inserts
 */
async function run<Value, Event extends { meta: { key: string } }>(
  events: Event[],
  initial: Value,
  call: (event: Event, value: Value) => any
): Promise<Value> {
  let value = initial;
  for (const event of events) {
    try {
      const result = await call(event, value);
      if (result && typeof result === "object") value = result;
    } catch (e) {
      console.error(`plugin "${event.meta.key}" failed on insert:`, e);
    }
  }
  return value;
}

export async function runComponentInsertCallbacks(
  component: Component
): Promise<Component> {
  const events = plugins.s.getComponentInsertEvents(store.getState().plugins);
  const result = await run(events, component, (event, value) => {
    const api: OnComponentInsertAPI<any> = {
      ...createApi(event.meta.key),
      component: value,
    };
    return event.payload(api);
  });
  // the id was assigned for this insert and is not the plugins to change
  return result.id === component.id ? result : { ...result, id: component.id };
}

export async function runComponentSaveCallbacks(
  component: Component,
  prevComponent: Component | null
): Promise<Component> {
  const events = plugins.s.getComponentSaveEvents(store.getState().plugins);
  const result = await run(events, component, (event, value) => {
    const api: OnComponentSaveAPI<any> = {
      ...createApi(event.meta.key),
      component: value,
      prevComponent,
    };
    return event.payload(api);
  });
  return result.id === component.id ? result : { ...result, id: component.id };
}

export async function runStoryInsertCallbacks(
  story: RawStory
): Promise<RawStory> {
  const events = plugins.s.getStoryInsertEvents(store.getState().plugins);
  return run(events, story, (event, value) => {
    const api: OnStoryInsertAPI<any> = {
      ...createApi(event.meta.key),
      insertedStory: value,
    };
    return event.payload(api);
  });
}
