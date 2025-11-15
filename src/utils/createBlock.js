import { parse, serialize } from "@wordpress/blocks";

// Convert HTML string to WordPress blocks
// This uses WordPress's built-in parser which understands block comment syntax
export const createBlockFromHtml = (html) => {
  if (!html || html.trim() === "") {
    return [];
  }

  try {
    // WordPress parse() function handles block comment delimiters automatically
    // e.g., <!-- wp:paragraph --> <p>Text</p> <!-- /wp:paragraph -->
    const blocks = parse(html);
    return blocks || [];
  } catch (error) {
    console.error("Error parsing HTML to blocks:", error);
    return [];
  }
};

// Convert a WordPress block to HTML with block comment delimiters
// This uses WordPress's built-in serializer which maintains the block structure
export const convertBlockToHtml = (block) => {
  if (!block) {
    return "";
  }

  try {
    // WordPress serialize() function converts blocks back to HTML with comments
    return serialize(block);
  } catch (error) {
    console.error("Error serializing block to HTML:", error);
    return "";
  }
};
