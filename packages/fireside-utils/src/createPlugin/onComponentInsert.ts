import * as t from "../types";

/**
 * called before a component is inserted into the story from outside the
 * storybook form (e.g. pasted by the copy plugin). Return a component to
 * insert that one instead, return nothing to insert the component unchanged.
 * The callback may be async, so it can wait for the user (`actions.alert`)
 * before it answers. The insert happens once the callback has settled.
 */
export type OnComponentInsert<State> = (
  api: t.OnComponentInsertAPI<State>
) => t.Component | void | Promise<t.Component | void>;

export default function onComponentInsert<
  State,
  Options extends t.PluginOptions
>(config: OnComponentInsert<State>, options: Options): t.PluginEvent[] {
  return [
    {
      type: "ON_COMPONENT_INSERT",
      meta: { key: options.key },
      payload: config,
    },
  ];
}
