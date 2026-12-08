import { RawStory } from "@kaminrunde/fireside-utils";
import updateStory from "./updateStory";
import { runStoryInsertCallbacks } from "./runInsertCallbacks";

/**
 * replaces the current story with a foreign one. Unlike updateStory the
 * plugins get to see (and change) the story before it lands
 */
export default async function insertStory(story: RawStory) {
  updateStory(await runStoryInsertCallbacks(story));
}
