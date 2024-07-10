// import { NodeViewComponentProps } from "@remirror/react";

// export const BulletListComponent = ({
//   node,
//   forwardRef,
// }: NodeViewComponentProps) => {
//   const { id, items } = node.attrs;

//   return (
//     <div>
//       <ul className="list-disc" contentEditable="false">
//         {/* {items.map((item: string, _i: number) => (
//           <li key={_i}>{item}</li>
//         ))}
//       </ul> */}
//         <li>*</li>
//       </ul>
//       <p ref={forwardRef} />
//     </div>
//   );
// };

import { NodeViewComponentProps } from "@remirror/react";
import React from "react";

const NewBulletListNodeView: React.FC<NodeViewComponentProps> = ({
  node,
  forwardRef,
}) => {
  return (
    <li ref={forwardRef}>
      {/* Customize list item rendering here */}*{node.textContent}
    </li>
  );
};

export default NewBulletListNodeView;
