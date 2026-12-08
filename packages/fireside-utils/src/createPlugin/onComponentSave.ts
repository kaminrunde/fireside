import * as t from "../types";

/**
 * called before a component that was created or edited in storybook is
 * saved. Return a component to save that one instead, return nothing to save
 * the component unchanged. The callback may be async, so it can wait for the
 * user (`actions.alert`) before it answers. Storybook stays open until the
 * callback has settled.
 */
export type OnComponentSave<State> = (
  api: t.OnComponentSaveAPI<State>
) => t.Component | void | Promise<t.Component | void>;

export default function onComponentSave<State, Options extends t.PluginOptions>(
  config: OnComponentSave<State>,
  options: Options
): t.PluginEvent[] {
  return [
    {
      type: "ON_COMPONENT_SAVE",
      meta: { key: options.key },
      payload: config,
    },
  ];
}
