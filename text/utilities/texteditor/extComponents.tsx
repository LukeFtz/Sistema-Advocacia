import { NodeViewComponentProps } from "@remirror/react";

export const BulletListComponent = ({
  node,
  forwardRef,
}: NodeViewComponentProps) => {
  const { id, items } = node.attrs;

  return (
    <div>
      <ul className="list-disc" contentEditable="false">
        {items.map((item: string, _i: number) => (
          <li key={_i}>{item}</li>
        ))}
      </ul>
      <p ref={forwardRef} />
    </div>
  );
};
