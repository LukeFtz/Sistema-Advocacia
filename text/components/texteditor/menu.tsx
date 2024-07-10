import "remirror/styles/all.css";
import {
  useActive,
  useCommands,
  useRemirror,
  useRemirrorContext,
} from "@remirror/react";
// import { } from "@remirror/extension-image";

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
  const { toggleBulletList } = useCommands();
  const { bulletList } = useActive();
  // const { commands } = useRemirrorContext();
  const { manager } = useRemirror();
  // const { commands } = useRemirrorContext({a});

  // const { state, onChange, commands } = useRemirror({
  //   extensions,
  //   managerSettings,
  // });

  const print = () => {
    // createInputRules([""])
    // manager.extensionStore.commands commands.np_bulletlist.tooggleNPBulletList();
    // console.log(tooggleNPBulletList());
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
