import React from "react";
import { NodeViewProps, NodeViewWrapper } from "@tiptap/react";
import Image from "next/image";

const ImageLinkWrapper: React.FC<NodeViewProps> = ({ node }) => {
  return (
    <NodeViewWrapper className="react-component">
      <a href={node.attrs.link} target="_blank">
        <img
          src={node.attrs.src}
          alt={node.attrs.alt}
          title={node.attrs.title}
          // layout="fill"
          style={{ objectFit: "contain" }}
        />
      </a>
    </NodeViewWrapper>
  );
};

export default ImageLinkWrapper;
