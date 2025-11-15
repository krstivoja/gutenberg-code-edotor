import { parse } from "@wordpress/blocks";
import { createBlockFromHtml } from "./createBlock";

export const convertHtmlToBlocks = (html) => {
  if (!html || html.trim() === "") {
    return [];
  }

  try {
    // First try to parse using custom HTML parser
    const blocks = createBlockFromHtml(html);
    if (blocks && blocks.length > 0) {
      return blocks;
    }
  } catch (error) {
    console.error("Error parsing HTML to blocks:", error);
  }

  // Fallback to WordPress block parser
  try {
    const parsedBlocks = parse(html);
    return parsedBlocks || [];
  } catch (error) {
    console.error("Error parsing with WordPress parser:", error);
    return [];
  }
};
