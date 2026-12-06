let uri: vscode.Uri | undefined
const disposables: vscode.Disposable[] = []
function open(document: vscode.TextDocument): Thenable<vscode.TextEditor> {
  return vscode.window.showTextDocument(document)
}
