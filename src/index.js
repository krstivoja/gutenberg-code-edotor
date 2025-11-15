import { useState, useCallback, useEffect } from "@wordpress/element";
import { createRoot } from "@wordpress/element";
import { ResizableBox } from "@wordpress/components";
import { dispatch, select } from "@wordpress/data";
import { useResizableEditor } from "./hooks/useResizableEditor";
import { useEditorContent } from "./hooks/useEditorContent";
import { TabEditor } from "./components/TabEditor";
import { addEditorButton } from "./utils/addEditorButton";
import { convertBlocksToHtml } from "./utils/blockToHtml";
import { convertHtmlToBlocks } from "./utils/htmlToBlocks";
import { convertBlocksToCleanHtml, convertCleanHtmlToBlocks } from "./utils/cleanHtml";
import "./editor-store";
import "./index.scss";

// Register the editor store
const editorStore = select("core/editor");
if (!editorStore) {
  console.error("Editor store not available");
}

const MyGutenbergDataLogger = () => {
  const [editorInstance, setEditorInstance] = useState(null);
  const [activeTab, setActiveTab] = useState("monaco");
  const [monacoContent, setMonacoContent] = useState("");
  const [isSyncing, setIsSyncing] = useState(false);
  const [cursorPosition, setCursorPosition] = useState(null);
  const [skipNextUpdate, setSkipNextUpdate] = useState(false);
  const {
    height,
    isActive,
    handleResize,
    handleResizeStart,
    toggleVisibility,
  } = useResizableEditor(editorInstance);
  const { content, setContent } = useEditorContent();

  // Initialize Plain HTML editor with current post content on mount
  useEffect(() => {
    const initializeContent = () => {
      try {
        const blocks = select("core/block-editor")?.getBlocks();
        if (blocks && blocks.length > 0) {
          const cleanHtml = convertBlocksToCleanHtml(blocks);
          setMonacoContent(cleanHtml);
          console.log("📋 Initialized Plain HTML editor with:", cleanHtml);
        }
      } catch (error) {
        console.error("Error initializing content:", error);
      }
    };

    // Wait for editor to be ready
    const unsubscribe = wp.data.subscribe(() => {
      const blocks = select("core/block-editor")?.getBlocks();
      if (blocks && blocks.length > 0 && !monacoContent) {
        initializeContent();
        if (unsubscribe) {
          unsubscribe();
        }
      }
    });

    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, []);

  const handleEditorDidMount = useCallback((editor) => {
    setEditorInstance(editor);
    window.monaco = editor;

    // Save cursor position on editor changes
    editor.onDidChangeCursorPosition((e) => {
      setCursorPosition(e.position);
    });
  }, []);

  const handleMonacoChange = useCallback(
    (value) => {
      if (isSyncing) return;

      console.group("📝 Plain HTML Editor Change");
      console.log("Input Clean HTML:", value);

      // Save current cursor position before update
      const currentPosition = editorInstance?.getPosition();
      setMonacoContent(value);

      setIsSyncing(true);
      setSkipNextUpdate(true);

      try {
        // Convert clean HTML (without block comments) to blocks
        const blocks = convertCleanHtmlToBlocks(value);
        console.log("Converted to Blocks:", blocks);
        if (blocks.length > 0) {
          dispatch("core/block-editor").resetBlocks(blocks);
        }
      } catch (error) {
        console.error("Error updating blocks:", error);
      } finally {
        setTimeout(() => {
          setIsSyncing(false);
        }, 100);
      }

      // Restore cursor position after a short delay
      if (currentPosition) {
        setTimeout(() => {
          editorInstance?.setPosition(currentPosition);
          editorInstance?.revealPositionInCenter(currentPosition);
        }, 0);
      }

      console.groupEnd();
    },
    [isSyncing, editorInstance]
  );

  const handleContentChange = useCallback((newContent) => {
    if (isSyncing) return;

    console.group("🔧 Raw HTML Editor Change");
    console.log("Input Raw HTML:", newContent);

    setIsSyncing(true);
    try {
      // Update both editors
      setContent(newContent);
      dispatch("core/editor").editPost({ content: newContent });

      // Also update the plain HTML editor with clean HTML (without block comments)
      const blocks = select("core/block-editor").getBlocks();
      console.log("Current Blocks:", blocks);
      if (blocks.length > 0) {
        const cleanHtml = convertBlocksToCleanHtml(blocks);
        console.log("Converted to Clean HTML:", cleanHtml);
        setMonacoContent(cleanHtml);
      }
    } catch (error) {
      console.error("Error updating content:", error);
    } finally {
      setTimeout(() => {
        setIsSyncing(false);
      }, 100);
    }

    console.groupEnd();
  }, []);

  // Update Plain HTML when blocks change
  useEffect(() => {
    if (isSyncing) return;
    if (skipNextUpdate) {
      setSkipNextUpdate(false);
      return;
    }

    console.group("🔄 Blocks Changed (from Gutenberg Editor)");

    setIsSyncing(true);

    try {
      const blocks = select("core/block-editor").getBlocks();
      console.log("Blocks from Editor:", blocks);

      // Convert to clean HTML (without block comments) for Plain HTML editor
      const cleanHtml = convertBlocksToCleanHtml(blocks);
      console.log("Converted to Clean HTML:", cleanHtml);

      // Only update if content has actually changed
      if (cleanHtml !== monacoContent) {
        // Save cursor position
        const currentPosition = editorInstance?.getPosition();

        setMonacoContent(cleanHtml);

        // Also update raw HTML editor (with block comments)
        const rawHtml = select("core/editor").getEditedPostContent();
        console.log("Raw HTML from Editor:", rawHtml);
        setContent(rawHtml);

        // Restore cursor position
        if (currentPosition && editorInstance) {
          setTimeout(() => {
            editorInstance.setPosition(currentPosition);
            editorInstance.revealPositionInCenter(currentPosition);
          }, 0);
        }
      }
    } catch (error) {
      console.error("Error updating HTML:", error);
    } finally {
      setTimeout(() => {
        setIsSyncing(false);
      }, 100);
    }

    console.groupEnd();
  }, [select("core/block-editor").getBlocks(), monacoContent, editorInstance]);

  // Listen for visibility changes
  useEffect(() => {
    const handleToggle = () => {
      toggleVisibility();
    };

    window.addEventListener("codeEditorToggle", handleToggle);
    return () => {
      window.removeEventListener("codeEditorToggle", handleToggle);
    };
  }, [toggleVisibility]);

  // Update editor height when it changes
  useEffect(() => {
    if (editorInstance) {
      editorInstance.layout();
    }
  }, [height, editorInstance]);

  return (
    <ResizableBox
      className={`code-editor-box ${isActive ? "is-active" : ""}`}
      size={{ height }}
      minHeight={100}
      enable={{ top: true }}
      onResizeStart={handleResizeStart}
      onResize={handleResize}
    >
      <div className="editor-data-container">
        <TabEditor
          tabs={[
            {
              id: "plain-html",
              label: "Plain HTML",
              language: "html",
              content: monacoContent,
              onChange: handleMonacoChange,
              onMount: handleEditorDidMount,
            },
            {
              id: "raw-html",
              label: "Raw HTML",
              language: "html",
              content: content,
              onChange: handleContentChange,
              onMount: handleEditorDidMount,
            },
            {
              id: "blocks",
              label: "Blocks Object",
              language: "json",
              content: JSON.stringify(
                select("core/block-editor").getBlocks(),
                null,
                2
              ),
              onChange: () => {},
              onMount: handleEditorDidMount,
              readOnly: true,
            },
          ]}
        />
      </div>
    </ResizableBox>
  );
};

const renderLoggerComponent = () => {
  const editorDiv = document.getElementById("editor");
  if (!editorDiv) return;

  let container = document.getElementById("code-editor");
  if (!container) {
    container = document.createElement("div");
    container.id = "code-editor";
    editorDiv.parentNode.insertBefore(container, editorDiv.nextSibling);
  }

  const root = createRoot(container);
  root.render(<MyGutenbergDataLogger />);
};

// Initialize both the editor and the button when WordPress is ready
wp.domReady(() => {
  renderLoggerComponent();
  addEditorButton();
});
