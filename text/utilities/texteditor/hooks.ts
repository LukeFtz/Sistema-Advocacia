import { useCallback } from "react";
import { useHelpers, useKeymap, useRemirror } from "@remirror/react";

// Hooks can be added to the context without the need for creating custom components
export const hooks = [
  () => {
    const { getJSON } = useHelpers();

    const handleSaveShortcut = useCallback(
      // @ts-ignore-line
      ({ state }) => {
        console.log(getJSON(state));

        return true; // Prevents any further key handlers from being run.
      },
      [getJSON]
    );

    // "Mod" means platform agnostic modifier key - i.e. Ctrl on Windows, or Cmd on MacOS
    useKeymap("Mod-s", handleSaveShortcut);
  },
];
