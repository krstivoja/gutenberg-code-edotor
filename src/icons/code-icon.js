import { createElement } from "@wordpress/element";

const CodeIcon = () =>
  createElement(
    "svg",
    {
      width: "20",
      height: "20",
      viewBox: "0 0 20 20",
      xmlns: "http://www.w3.org/2000/svg",
    },
    createElement("path", {
      d: "M6.56 14.3l-4.29-4.3 4.29-4.3 1.42 1.41L4.7 10l3.27 3.27-1.41 1.42zm6.88 0l4.29-4.3-4.29-4.3-1.42 1.41L15.3 10l-3.27 3.27 1.41 1.42z",
      fill: "currentColor",
    })
  );

export default CodeIcon;
