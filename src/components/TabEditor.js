import { useState } from "@wordpress/element";
import Editor from "@monaco-editor/react";

export const TabEditor = ({ tabs, onTabChange }) => {
  const [activeTab, setActiveTab] = useState(tabs[0].id);

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    if (onTabChange) {
      onTabChange(tabId);
    }
  };

  const activeTabData = tabs.find((tab) => tab.id === activeTab);

  return (
    <div className="tab-editor">
      <div className="tab-editor-header">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tab-button ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => handleTabClick(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="tab-editor-content">
        {activeTabData && (
          <Editor
            height="100%"
            theme="vs"
            language={activeTabData.language}
            value={activeTabData.content}
            onChange={activeTabData.onChange}
            onMount={activeTabData.onMount}
            options={{
              automaticLayout: true,
              minimap: { enabled: false },
              scrollBeyondLastLine: false,
              lineNumbers: "on",
              renderWhitespace: "selection",
              wordWrap: "on",
              folding: true,
              foldingStrategy: "indentation",
              showFoldingControls: "always",
              readOnly: activeTabData.readOnly || false,
              ...activeTabData.options,
            }}
          />
        )}
      </div>
    </div>
  );
};
