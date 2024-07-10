import { NodeViewComponentProps } from "@remirror/react";
import { ComponentType } from "react";
import {
  CustomHandler,
  Dynamic,
  ExtensionPriority,
  Handler,
  PlainExtension,
  Static,
  hasTransactionChanged,
  StateUpdateLifecycleProps,
  NodeExtension,
  NodeExtensionSpec,
  DOMCompatibleAttributes,
  PrimitiveSelection,
  toggleMark,
  ExtensionCommandReturn,
  ValidOptions,
} from "remirror";
import {
  command,
  CommandFunction,
  extension,
  ExtensionTag,
  NodeViewMethod,
  ProsemirrorNode,
  assertGet,
} from "@remirror/core";
import { BulletListComponent } from "./extComponents";
import { BulletListExtension, toggleList } from "remirror/extensions";
import { NodeSelection, Transaction } from "@remirror/pm/state";
import { ExtensionListTheme } from "@remirror/theme";
import { NodeType } from "@remirror/pm/model";
import { Options } from "autoprefixer";
// import { hasStateChanged } from "remirror/extension-positioner";

interface NPBulletListType {
  // `Static` types can only be provided at instantiation.
  type?: Static<"np_bulletlist">;
  // disableExtraAttributes: true;
  enableSpine?: boolean;

  // `Handlers` are used to represent event handlers.
  onChange?: Handler<() => void>;
  // // // to you to integrate them properly.
  keyBindings: CustomHandler<Record<string, () => boolean>>;
  // export type CustomHandlerKeyList<Options extends ValidOptions> = Array<CustomHandlerKey<Options>>;
  // keyBindings: CustomHandler<Record<string, () => boolean>>;
}

// @extension<NPBulletListType>({
//   defaultOptions: { type: "np_bulletlist" },
//   defaultPriority: ExtensionPriority.High,
//   disableExtraAttributes: true,

//   // Let's the extension know that these are the static keys
//   staticKeys: ["type"],

//   // Provides the keys which should be converted into handlers.
//   handlerKeys: ["onChange"],

//   // Provides the keys which should be created treated as custom handlers.
//   customHandlerKeys: ["keyBindings"],
// })

// export class NPBulletListExtension extends PlainExtension<NPBulletListType> {
//   get name() {
//     return "np_bulletlist" as const;
//   }

//   onTransaction(parameter: StateUpdateLifecycleProps) {
//     // const { state } = parameter;
//     const { tr, state, previousState } = parameter;

//     const hasChanged = tr
//       ? hasTransactionChanged(tr)
//       : !state.doc.eq(previousState.doc) ||
//         !state.selection.eq(previousState.selection);

//     if (!hasChanged) {
//       return;
//     }

//     if (state.doc.textContent.includes("np_bulletlist")) {
//       // Call the handler when certain text is matched
//       this.options.onChange();
//     }
//   }
// }

declare global {
  namespace Remirror {
    interface AllExtensions {
      bulletList: BulletListExtension;
    }
  }
}

export interface BulletListOptions {
  /**
   * Set this to true to add a spine.
   */
}

// @extension<NPBulletListType>({
//   defaultOptions: { enableSpine: false },
//   staticKeys: ["type"],
//   handlerKeys: ["onChange"],
//   customHandlerKeys: ["keyBindings"],
// })
export class NPBulletListExtension extends NodeExtension<NPBulletListType> {
  get name() {
    return "np_bulletlist" as const;
  }

  createTags() {
    return [ExtensionTag.Block, ExtensionTag.ListContainerNode];
  }

  keys() {
    return {
      Tab: (props: any) => {
        const { commands } = props;
        if (commands.queryNodeIsOfType({ nodeType: "listItem" })) {
          return commands.updateAttributes("listItem", { indent: "2em" });
        }
        return false;
      },
    };
  }

  // type: ;
  ReactComponent: ComponentType<NodeViewComponentProps> = BulletListComponent;

  onTransaction(parameter: StateUpdateLifecycleProps) {
    // const { state } = parameter;
    const { tr, state, previousState } = parameter;

    const hasChanged = tr
      ? hasTransactionChanged(tr)
      : !state.doc.eq(previousState.doc) ||
        !state.selection.eq(previousState.selection);

    if (!hasChanged) {
      return;
    }

    if (state.doc.textContent.includes("np_bulletlist")) {
      // Call the handler when certain text is matched
      this.options.onChange();
    }
  }

  createNodeViews(): NodeViewMethod | Record<string, never> {
    if (!this.options.enableSpine) {
      return {};
    }

    return (_, view, getPos) => {
      const dom = document.createElement("div");
      dom.style.position = "relative";

      const pos = (getPos as () => number)();
      const $pos = view.state.doc.resolve(pos + 1);

      const parentListItemNode: ProsemirrorNode | undefined = $pos.node(
        $pos.depth - 1
      );

      const isFirstLevel = parentListItemNode?.type?.name !== "listItem";

      if (!isFirstLevel) {
        const spine = document.createElement("div");
        spine.contentEditable = "false";
        spine.classList.add(ExtensionListTheme.LIST_SPINE);

        spine.addEventListener("click", (event) => {
          const pos = (getPos as () => number)();
          const $pos = view.state.doc.resolve(pos + 1);
          const parentListItemPos: number = $pos.start($pos.depth - 1);
          const selection = NodeSelection.create(
            view.state.doc,
            parentListItemPos - 1
          );
          view.dispatch(view.state.tr.setSelection(selection));
          this.store.commands.toggleListItemClosed();

          event.preventDefault();
          event.stopPropagation();
        });
        dom.append(spine);
      }

      const contentDOM = document.createElement("ul");
      contentDOM.classList.add(ExtensionListTheme.UL_LIST_CONTENT);
      dom.append(contentDOM);

      return {
        dom,
        contentDOM,
      };
    };
  }

  // createExtensions() {
  //   return [
  //     new ListItemExtension({
  //       priority: ExtensionPriority.Low,
  //       enableCollapsible: this.options.enableSpine,
  //     }),
  //   ];
  // }

  createNodeSpec(): NodeExtensionSpec {
    return {
      attrs: {
        id: { default: null },
        items: { default: [] },
      },
      content: "block+",
      // content: "‘block*’,",
      toDOM: (node) => {
        const attrs: DOMCompatibleAttributes = {
          "data-user-id": node.attrs.id,
          "data-user-items": node.attrs.items,
        };
        return ["div", attrs, 0];
      },
      parseDOM: [
        {
          attrs: {
            id: { default: null },
            items: { default: [] },
          },
          tag: "div[data-user-id]",
          getAttrs: (dom) => {
            const node = dom as HTMLAnchorElement;
            const id = node.getAttribute("data-user-id");
            const items = node.getAttribute("data-user-item");

            return {
              id,
              items,
            };
          },
        },
      ],
    };
  }

  // @command()
  // tooggleNPBulletList(selection?: PrimitiveSelection): CommandFunction {
  //   return toggleMark({ type: this.type + "", selection });
  // }
  // }
  // @command({
  //   icon: "listUnordered",
  //   label: ({ t }) => t(Messages.BULLET_LIST_LABEL),
  // })
  // tooggleNPBulletList(): CommandFunction {
  //   return toggleList(
  //     this.type,
  //     assertGet(this.store.schema.nodes, "listItem")
  //   );
  // }

  // @command({ icon: 'listUnordered', label: ({ t }) => t(Messages.BULLET_LIST_LABEL) })
  // toggleBulletList(): CommandFunction {
  //   return toggleList(this.type, assertGet(this.store.schema.nodes, 'listItem'));
  // }

  // @command()
  // toggleList(): CommandFunction {
  //   // return toggleList({ nodeType: this.type},state.schema.nodes.ul)
  //   return toggleList(
  //     this.type,
  //     assertGet(this.store.schema.nodes, "listItem")
  //   );
  // }

  @command("toggleNPBulletList")
  toggleNPBulletList: CommandFunction = ({ state, dispatch }) => {
    return toggleList(state.schema.nodes.bulletList)(state, dispatch);
  };

  createCommands(): ExtensionCommandReturn {
    return {
      toggleNPBulletList(): CommandFunction {
        return toggleList(
          this.type,
          assertGet(this.store.schema.nodes, "listItem")
        );
      },
    };
  }
  // @command("toggleNPBulletList", { nodeType: this.type })
  // toggleNPBulletList: CommandFunction = ({ state, dispatch }) => {
  //   return toggleList(state.schema.nodes.bulletList)(state, dispatch);
  // };

  // @command()
}
