import * as t from "../types";
import extendComponent, { ExtendComponent } from "./extendComponent";
import extendGridRow, { ExtendGridRow } from "./extendGridRow";
import extendSettingsPage, { ExtendSettingsPage } from "./extendSettingsPage";
import createStaticComponent, {
  CreateStaticComponent,
} from "./createStaticComponent";
import createPage, { CreatePage } from "./createPage";
import onStoryUpdate, { OnStoryUpdate } from "./onStoryUpdate";
import onComponentInsert, { OnComponentInsert } from "./onComponentInsert";
import onComponentSave, { OnComponentSave } from "./onComponentSave";
import onStoryInsert, { OnStoryInsert } from "./onStoryInsert";
import extendComponentButtonList, {
  ExtendComponentButtonList,
} from "./extendComponentButtonList";

type PluginContext<State, Options> = {
  extendComponent: (config: ExtendComponent<State>) => void;
  extendGridRow: (config: ExtendGridRow<State>) => void;
  extendSettingsPage: (config: ExtendSettingsPage<State>) => void;
  extendComponentButtonList: (config: ExtendComponentButtonList<State>) => void;
  createPage: (config: CreatePage<State>) => void;
  createStaticComponent: (config: CreateStaticComponent<State>) => void;
  onStoryUpdate: (cb: OnStoryUpdate<State>) => void;
  onComponentInsert: (cb: OnComponentInsert<State>) => void;
  onComponentSave: (cb: OnComponentSave<State>) => void;
  onStoryInsert: (cb: OnStoryInsert<State>) => void;
  options: Options;
  actions: t.PluginActions;
};

export default function createPlugin<State, Options extends t.PluginOptions>(
  cb: (context: PluginContext<State, Options>, options: Options) => State
): (options: Options, actions: t.PluginActions) => t.PluginEvent[] {
  return (options, actions) => {
    let events: t.PluginEvent[] = [];

    const context: PluginContext<State, Options> = {
      extendComponent: (config) => {
        events.push(...extendComponent(config, options));
      },
      extendGridRow: (config) => {
        events.push(...extendGridRow(config, options));
      },
      extendSettingsPage: (config) => {
        events.push(...extendSettingsPage(config, options));
      },
      extendComponentButtonList: (config) => {
        events.push(...extendComponentButtonList(config, options));
      },
      createPage: (config) => {
        events.push(...createPage(config, options));
      },
      createStaticComponent: (config) => {
        events.push(...createStaticComponent(config, options));
      },
      onStoryUpdate: (config) => {
        events.push(...onStoryUpdate(config, options));
      },
      onComponentInsert: (config) => {
        events.push(...onComponentInsert(config, options));
      },
      onComponentSave: (config) => {
        events.push(...onComponentSave(config, options));
      },
      onStoryInsert: (config) => {
        events.push(...onStoryInsert(config, options));
      },
      options,
      actions,
    };

    const initialState = cb(context, options);

    events.push({
      type: "INITIAL_STATE",
      meta: options,
      payload: initialState,
    });

    return events;
  };
}
