import { serialize, createBlock } from "@wordpress/blocks";

/**
 * Convert blocks to clean HTML without WordPress block comment delimiters
 * This is for the Plain HTML editor view
 */
export const convertBlocksToCleanHtml = (blocks) => {
  if (!blocks || blocks.length === 0) {
    return "";
  }

  // Serialize all blocks and then strip the comment delimiters
  const serialized = blocks.map(block => serialize(block)).join("\n");

  // Remove all WordPress block comment delimiters
  // Pattern: <!-- wp:blockname {...} --> and <!-- /wp:blockname -->
  // Also handles newlines before and after comments
  let cleanHtml = serialized;

  // Remove opening block comments with optional newlines
  cleanHtml = cleanHtml.replace(/<!--\s+wp:[^>]+-->\n?/g, '');

  // Remove closing block comments with optional newlines
  cleanHtml = cleanHtml.replace(/\n?<!--\s+\/wp:[^>]+-->/g, '');

  // Clean up any multiple newlines left behind
  cleanHtml = cleanHtml.replace(/\n\n+/g, '\n');

  return cleanHtml.trim();
};

/**
 * Convert clean HTML (without block comments) to WordPress blocks
 * This handles HTML from the Plain HTML editor
 */
export const convertCleanHtmlToBlocks = (html) => {
  if (!html || html.trim() === "") {
    return [];
  }

  try {
    // Parse the HTML into a DOM
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, "text/html");
    const blocks = [];

    // Process each top-level element in the body
    Array.from(doc.body.children).forEach((element) => {
      const block = elementToBlock(element);
      if (block) {
        blocks.push(block);
      }
    });

    console.log("🔍 Converted clean HTML to blocks:", blocks);
    return blocks;
  } catch (error) {
    console.error("Error converting clean HTML to blocks:", error);
    return [];
  }
};

/**
 * Convert a DOM element to a WordPress block object
 */
function elementToBlock(element) {
  const tagName = element.tagName.toLowerCase();

  // Get all classes
  const classes = Array.from(element.classList);

  // Check for type-* classes (type-group, type-row, type-stack, type-grid)
  const typeClass = classes.find(cls => cls.startsWith('type-'));

  // Handle div elements (could be groups)
  if (tagName === 'div') {
    // Determine if this is a group block
    let layout = { type: "constrained" };
    const otherClasses = classes.filter(cls => !cls.startsWith('type-') && !cls.startsWith('wp-block-'));

    if (typeClass) {
      // Map type-* classes to layout configurations
      switch (typeClass) {
        case 'type-group':
          layout = { type: "constrained" };
          break;
        case 'type-row':
          layout = { type: "flex", flexWrap: "nowrap" };
          break;
        case 'type-stack':
          layout = { type: "flex", orientation: "vertical" };
          break;
        case 'type-grid':
          layout = { type: "grid" };
          break;
        default:
          layout = { type: "constrained" };
      }
    }

    const attributes = {
      layout,
    };

    // Add className if there are other classes
    if (otherClasses.length > 0) {
      attributes.className = otherClasses.join(' ');
    }

    // Process inner blocks
    const innerBlocks = [];
    Array.from(element.children).forEach((child) => {
      const innerBlock = elementToBlock(child);
      if (innerBlock) {
        innerBlocks.push(innerBlock);
      }
    });

    return createBlock("core/group", attributes, innerBlocks);
  }

  // Handle paragraph
  if (tagName === 'p') {
    // WordPress paragraph blocks store content in attributes.content
    const content = element.innerHTML;
    return createBlock("core/paragraph", {
      content: content,
    });
  }

  // Handle headings (h1-h6)
  if (tagName.match(/^h[1-6]$/)) {
    const level = parseInt(tagName.charAt(1));
    return createBlock("core/heading", {
      level: level,
      content: element.innerHTML,
    });
  }

  // Handle images
  if (tagName === 'figure' && element.querySelector('img')) {
    const img = element.querySelector('img');
    return createBlock("core/image", {
      url: img.src || "",
      alt: img.alt || "",
    });
  }

  if (tagName === 'img') {
    return createBlock("core/image", {
      url: element.src || "",
      alt: element.alt || "",
    });
  }

  // Handle lists
  if (tagName === 'ul' || tagName === 'ol') {
    const ordered = tagName === 'ol';
    const values = element.innerHTML;
    return createBlock("core/list", {
      ordered: ordered,
      values: values,
    });
  }

  // For unknown elements, wrap in HTML block
  return createBlock("core/html", {
    content: element.outerHTML,
  });
}
