import Image from "@tiptap/extension-image";
import { ReactNodeViewRenderer } from "@tiptap/react";
// import ImageLinkWrapper from "../extension-components/ImageLinkWrapper";
import ImageLinkWrapper from "../extension-components/ImageLinkWrapper";

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    imagelink: {
      setImageLink: (options: {
        src: string;
        alt?: string;
        title?: string;
        link: string;
      }) => ReturnType;
    };
  }
}

const ImageLink = Image.extend({
  name: "imagelink",
  addAttributes() {
    return {
      ...this.parent?.(),
      link: {
        default: "",
        parseHTML: (element) => element.getAttribute("img-link"),
      },
    };
  },

  parseHTML() {
    return [
      {
        tag: "a",
        getAttrs: (node) => node.getAttribute("img-link") !== "" && null,
      },
      {
        tag: this.options.allowBase64
          ? "img[src]"
          : 'img[src]:not([src^="data:"])',
      },
    ];
  },

  addCommands() {
    return {
      ...this.parent?.(),
      setImageLink:
        (options) =>
        ({ commands }) => {
          return commands.insertContent({
            type: this.name,
            attrs: options,
          });
        },
    };
  },

  addNodeView() {
    return ReactNodeViewRenderer(ImageLinkWrapper);
  },
});

export default ImageLink;
