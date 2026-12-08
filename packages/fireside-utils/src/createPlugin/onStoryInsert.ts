import * as t from "../types";

/**
 * called before a whole story replaces the current one via
 * `actions.insertStory` (e.g. "Insert whole story" of the copy plugin).
 * Return a story to insert that one instead, return nothing to insert the
 * story unchanged. The callback may be async, so it can wait for the user
 * (`actions.alert`) before it answers.
 */
export type OnStoryInsert<State> = (
  api: t.OnStoryInsertAPI<State>
) => t.RawStory | void | Promise<t.RawStory | void>;

export default function onStoryInsert<State, Options extends t.PluginOptions>(
  config: OnStoryInsert<State>,
  options: Options
): t.PluginEvent[] {
  return [
    {
      type: "ON_STORY_INSERT",
      meta: { key: options.key },
      payload: config,
    },
  ];
}
