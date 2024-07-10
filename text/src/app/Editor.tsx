"use client";
import React, { useCallback, useEffect, useRef } from "react";
import {
  BoldExtension,
  CalloutExtension,
  HeadingExtension,
  ItalicExtension,
  ImageExtension,
  LinkExtension,
  BulletListExtension,
  ListItemExtension,
} from "remirror/extensions";
import { Remirror, useRemirror, EditorComponent } from "@remirror/react";
import "remirror/styles/all.css";
import { hooks } from "../../utilities/texteditor/hooks";
import { Menu } from "../../components/texteditor/menu";
import { NPBulletListExtension } from "../../utilities/texteditor/extensions";
import { ExtensionPriority, InvalidContentHandler, uniqueId } from "remirror";
import { AllStyledComponent } from "@remirror/styles/emotion";
import { extensions } from "../../utilities/texteditor/default";

const TextEditor: React.FC = () => {
  const onError: InvalidContentHandler = useCallback(
    ({ json, invalidContent, transformers }) => {
      console.log(json);
      console.log("InvalidContent");
      console.log(invalidContent);
      console.log("Transformers");
      console.log(transformers);
      // Automatically remove all invalid nodes and marks.
      return transformers.remove(json, invalidContent);
    },
    []
  );

  const { manager, state } = useRemirror({
    extensions: extensions,
    onError,
  });

  useEffect(() => {
    console.log(manager);
  }, [manager]);

  return (
    <div className="w-full h-full">
      <div className="w-full h-full overflow-y-auto remirror-theme">
        <AllStyledComponent>
          <Remirror
            manager={manager}
            initialContent={state}
            hooks={hooks}
            placeholder="Digite um texto..."
            // autoRender="end"
            // autoFocus={true}
          >
            <Menu />
            <EditorComponent />
          </Remirror>
        </AllStyledComponent>
        {/* <div id="editorjs" className="w-full h-full"></div> */}
      </div>
    </div>
  );

  // return <div />;
};

export default TextEditor;
