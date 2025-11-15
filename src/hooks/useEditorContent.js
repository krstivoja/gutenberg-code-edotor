import { useState, useEffect } from "@wordpress/element";
import { select } from "@wordpress/data";

export const useEditorContent = () => {
  const [content, setContent] = useState("");
  const [selection, setSelection] = useState(null);

  useEffect(() => {
    // Get initial content from the editor
    const updateContent = () => {
      const editorContent = select("core/editor")?.getEditedPostContent();
      if (editorContent !== undefined) {
        setContent(editorContent);
      }
    };

    updateContent();

    // Subscribe to editor changes
    const unsubscribe = wp.data.subscribe(() => {
      updateContent();
    });

    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, []);

  return {
    content,
    selection,
    setContent,
  };
};
