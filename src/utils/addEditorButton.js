import { registerPlugin } from "@wordpress/plugins";
import { PluginMoreMenuItem } from "@wordpress/editor";
import { createElement } from "@wordpress/element";
import CodeIcon from "../icons/code-icon";

const CodeEditorToggle = () => {
  const handleToggle = () => {
    window.dispatchEvent(new CustomEvent("codeEditorToggle"));
  };

  return createElement(
    PluginMoreMenuItem,
    {
      icon: CodeIcon,
      onClick: handleToggle,
    },
    "Toggle Code Editor"
  );
};

export const addEditorButton = () => {
  registerPlugin("gutenberg-code-editor", {
    render: CodeEditorToggle,
  });
};
