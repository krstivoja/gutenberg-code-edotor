import { useState, useCallback } from "@wordpress/element";

export const useResizableEditor = (editorInstance) => {
  const [height, setHeight] = useState(300);
  const [isActive, setIsActive] = useState(true);

  const handleResize = useCallback((event, direction, ref, delta) => {
    const newHeight = parseInt(ref.style.height);
    setHeight(newHeight);

    // Update CSS variable
    document.documentElement.style.setProperty(
      "--code-editor-height",
      `${newHeight}px`
    );

    // Trigger editor layout update
    if (editorInstance) {
      setTimeout(() => {
        editorInstance.layout();
      }, 0);
    }
  }, [editorInstance]);

  const handleResizeStart = useCallback(() => {
    // Optional: Add any resize start logic here
  }, []);

  const toggleVisibility = useCallback(() => {
    setIsActive((prev) => !prev);
  }, []);

  return {
    height,
    isActive,
    handleResize,
    handleResizeStart,
    toggleVisibility,
  };
};
