import {
  BoldExtension,
  BulletListExtension,
  CalloutExtension,
  HeadingExtension,
  ImageExtension,
  ItalicExtension,
  LinkExtension,
  ListItemExtension,
} from "remirror/extensions";
import { NPBulletListExtension } from "./extensions";

export const extensions = () => [
  new HeadingExtension({ levels: [1, 2, 3] }),
  new BoldExtension({ disableExtraAttributes: false }),
  new ItalicExtension(),
  new ImageExtension({ enableResizing: false }),
  new NPBulletListExtension({
    disableExtraAttributes: true,
    type: "np_bulletlist",
    // extraAttributes: {
    //   id: () => uniqueId(),
    // },
    // priority: ExtensionPriority.High,
  }),
  // new NPBulletListExtension({
  //   // type: "np_bulletlist",
  //   // extraAttributes: {
  //   //   id: () => uniqueId(),
  //   // },
  //   // priority: ExtensionPriority.High,
  // }),
  new BulletListExtension({ enableSpine: true }),
  new ListItemExtension({ disableExtraAttributes: false }),
  new LinkExtension({ autoLink: true, selectTextOnClick: true }),
  new CalloutExtension({ defaultType: "warn" }),
];
