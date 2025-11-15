import { useEffect, useRef } from "@wordpress/element";
import * as monaco from "monaco-editor/esm/vs/editor/editor.api";
import { registerHtmlCompletion } from "../utils/completionProvider";

export const CodeEditor = ({ content, onChange, onMount, options = {}, selection }) => {
  const editorRef = useRef(null);
  const containerRef = useRef(null);
  const isUpdatingRef = useRef(false);

  useEffect(() => {
    if (!containerRef.current) return;

    // Create the editor instance
    const editor = monaco.editor.create(containerRef.current, {
      value: content || "",
      theme: "vs-dark",
      ...options,
    });

    editorRef.current = editor;

    // Register HTML completion provider
    if (options.language === "html") {
      registerHtmlCompletion(monaco);
    }

    // Set up onChange handler
    editor.onDidChangeModelContent(() => {
      if (!isUpdatingRef.current && onChange) {
        const value = editor.getValue();
        onChange(value);
      }
    });

    // Call onMount callback
    if (onMount) {
      onMount(editor);
    }

    // Cleanup on unmount
    return () => {
      editor.dispose();
    };
  }, []);

  // Update content when it changes externally
  useEffect(() => {
    if (editorRef.current && content !== undefined) {
      const currentValue = editorRef.current.getValue();
      if (currentValue !== content) {
        isUpdatingRef.current = true;
        const position = editorRef.current.getPosition();
        editorRef.current.setValue(content);
        if (position) {
          editorRef.current.setPosition(position);
        }
        isUpdatingRef.current = false;
      }
    }
  }, [content]);

  // Update selection when it changes
  useEffect(() => {
    if (editorRef.current && selection) {
      editorRef.current.setSelection(selection);
      editorRef.current.revealRangeInCenter(selection);
    }
  }, [selection]);

  return <div ref={containerRef} style={{ height: "100%", width: "100%" }} />;
};
