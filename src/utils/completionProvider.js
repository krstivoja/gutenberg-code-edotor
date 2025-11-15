export const registerHtmlCompletion = (monaco) => {
  // Register HTML completion provider for WordPress blocks
  monaco.languages.registerCompletionItemProvider("html", {
    provideCompletionItems: (model, position) => {
      const suggestions = [
        {
          label: "wp:paragraph",
          kind: monaco.languages.CompletionItemKind.Snippet,
          insertText: '<!-- wp:paragraph -->\n<p>${1:Text here}</p>\n<!-- /wp:paragraph -->',
          insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: "WordPress paragraph block",
        },
        {
          label: "wp:heading",
          kind: monaco.languages.CompletionItemKind.Snippet,
          insertText: '<!-- wp:heading -->\n<h2 class="wp-block-heading">${1:Heading text}</h2>\n<!-- /wp:heading -->',
          insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: "WordPress heading block",
        },
        {
          label: "wp:image",
          kind: monaco.languages.CompletionItemKind.Snippet,
          insertText: '<!-- wp:image -->\n<figure class="wp-block-image"><img src="${1:url}" alt="${2:alt text}"/></figure>\n<!-- /wp:image -->',
          insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: "WordPress image block",
        },
        {
          label: "wp:list",
          kind: monaco.languages.CompletionItemKind.Snippet,
          insertText: '<!-- wp:list -->\n<ul>\n\t<li>${1:Item}</li>\n</ul>\n<!-- /wp:list -->',
          insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: "WordPress list block",
        },
        {
          label: "wp:group",
          kind: monaco.languages.CompletionItemKind.Snippet,
          insertText: '<!-- wp:group -->\n<div class="wp-block-group">\n\t${1}\n</div>\n<!-- /wp:group -->',
          insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: "WordPress group block",
        },
      ];

      return { suggestions };
    },
  });
};
