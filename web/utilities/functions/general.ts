import { reviewItem, reviewType, textClean } from "../types";
import { REVIEWS } from "./reviews_example";

export const clearText = (text: string) => {
  let data = [] as textClean[];
  const textsplited = text.split("<");
  if (textsplited.length === 1) {
    const auxText: textClean = {
      type: "TEXT",
      content: text,
      href: null,
    };
    data.push(auxText);
  } else {
    textsplited.map((item) => {
      if (item.startsWith("b>")) {
        const auxText: textClean = {
          type: "BOLD",
          content: item.replace("b>", ""),
          href: null,
        };
        data.push(auxText);
      } else if (item.startsWith("i>")) {
        const auxText: textClean = {
          type: "ITALIC",
          //   content: item.replace("i>", ""),
          content: item.replace("i>", ""),
          href: null,
        };
        data.push(auxText);
      } else if (item.startsWith('a href="')) {
        let auxText: textClean = {} as textClean;
        auxText.type = "LINK";
        const auxLink = item.split('">');
        auxLink.map((_item, index) => {
          if (index === 0) {
            const auxSplice = _item.slice(0, _item.indexOf('">'));
            auxText.href = auxSplice.replace('a href="', "");
          } else {
            auxText.content = _item;
          }
        });
        data.push(auxText);
      } else {
        const auxText: textClean = {
          type: "PARAGRAPH",
          content: item.replace(/\/b>|\/i>|\/a>/gi, ""),
          href: null,
        };
        data.push(auxText);
      }
    });
  }
  return data;
};

export const formatReviewData = () => {
  const resData = REVIEWS;
  let data: reviewItem[][] = [];
  let addNewRow: reviewItem[] = [];

  resData.reviews.map((item, _i) => {
    if (addNewRow.length === 3) {
      data = [...data, addNewRow];
      addNewRow = [item];
      if (_i + 1 === resData.reviews.length) {
        data = [...data, addNewRow];
      }
    } else {
      addNewRow = [...addNewRow, item];
      if (_i + 1 === resData.reviews.length) {
        data = [...data, addNewRow];
      }
    }
  });
  return data;
};
