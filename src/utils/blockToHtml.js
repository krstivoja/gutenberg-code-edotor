import { serialize } from "@wordpress/blocks";
import { convertBlockToHtml } from "./createBlock";

export const convertBlocksToHtml = (blocks) => {
  if (!blocks || blocks.length === 0) {
    return "";
  }

  // Convert each block to HTML
  const htmlArray = blocks.map((block) => {
    try {
      return convertBlockToHtml(block);
    } catch (error) {
      console.error("Error converting block to HTML:", error, block);
      // Fallback to serialize if custom conversion fails
      return serialize(block);
    }
  });

  return htmlArray.join("\n");
};
