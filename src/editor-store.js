import { registerPlugin } from '@wordpress/plugins';
import { store as editorStore } from '@wordpress/editor';

registerPlugin('gutenberg-code-editor-store', {
    render: () => {
        // This is just to register the store
        return null;
    },
});