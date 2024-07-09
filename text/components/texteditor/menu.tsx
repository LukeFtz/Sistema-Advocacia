import "remirror/styles/all.css";
import { useActive, useCommands } from "@remirror/react";
// import { } from "@remirror/extension-image";
import { useRemirrorContext } from "@remirror/react";

export const BtnHeading = () => {
  const { toggleHeading, focus } = useCommands();
  const active = useActive();

  return (
    <button
      onClick={() => toggleHeading({ level: 2, class: "custom-orange" })}
      disabled={toggleHeading.enabled() === false}
      style={{ fontWeight: active.bold() ? "bold" : undefined }}
    >
      H
    </button>
  );
};

export const BtnList = () => {
  const { toggleBulletList, toggleListItemClosed, tooggleNPBulletList } =
    useCommands();
  const { bulletList } = useActive();
  const { commands } = useRemirrorContext();

  const print = () => {
    // createInputRules([""])
    commands.tooggleNPBulletList();
    console.log(tooggleNPBulletList());
  };

  return (
    <button
      onClick={() => print()}
      disabled={toggleBulletList.enabled() === false}
      style={{ fontWeight: bulletList() ? "bold" : undefined }}
      //   disabled={selectLink.enabled() === false}
    >
      List
    </button>
  );
};

export const BtnLink = () => {
  const { selectLink } = useCommands();
  const active = useActive();

  return (
    <button
      onClick={() => selectLink()}
      //   disabled={selectLink.enabled() === false}
    >
      Link
    </button>
  );
};

export const BtnBold = () => {
  const { toggleBold, focus } = useCommands();
  const active = useActive();

  return (
    <button
      onClick={() => toggleBold()}
      disabled={toggleBold.enabled() === false}
      style={{ fontWeight: active.bold() ? "bold" : undefined }}
    >
      B
    </button>
  );
};

// export const BtnImage = () => {
//   const { insertImage, uploadImage } = useCommands();
//   const active = useActive();

//   return (
//     <button
//       onClick={() => insertImage({ src: "data:image" })}
//       //   disabled={toggleBold.enabled() === false}
//       style={{ fontWeight: active.bold() ? "bold" : undefined }}
//     >
//       Img
//     </button>
//   );
// };

export const Menu = () => {
  return (
    <div className="flex">
      <BtnBold />
      <BtnHeading />
      <BtnLink />
      <BtnList />
      {/* <BtnImage /> */}
    </div>
  );
};
