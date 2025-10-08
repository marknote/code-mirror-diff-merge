import { EditorView, basicSetup } from "codemirror";
import { unifiedMergeView } from "codemirror-merge-alpinex";
import { undo, redo } from "@codemirror/commands"

function loadContent(original, current, allowChange = false) {
    function onChange(callback) {
        return EditorView.updateListener.of((update) => {
            if (update.docChanged) {
                callback(update);
            }
        });
    }

    const view = new EditorView({
        parent: document.body,
        doc: current,
        extensions: [
            basicSetup,
            EditorView.lineWrapping,
            unifiedMergeView({
                original,
                mergeControls: allowChange,
            }),
            onChange((update) => {
                //console.log('New content:', update.state.doc.toString());
                window.newContent = update.state.doc.toString();
            }),
            EditorView.editable.of(allowChange) 
        ]
    });


    document.getElementById('undoBtn').addEventListener('click', () => {
         undo({ state: view.state, dispatch: view.dispatch });

    });

    document.getElementById('redoBtn').addEventListener('click', () => {
        redo({ state: view.state, dispatch: view.dispatch });
    }); 
    if (!allowChange) {
        document.getElementById('buttons').style = 'display:none';
    }
}

//loadContent('one\ntwo\nthree\nfour', 'one\ntwo\nthree\nfive', false);
window.loadContent = loadContent;