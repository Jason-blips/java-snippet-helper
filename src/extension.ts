import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {

    const insertAtCursor = (text: string) => {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            vscode.window.showErrorMessage("No active editor found.");
            return;
        }
        editor.edit(editBuilder => {
            const position = editor.selection.active;
            editBuilder.insert(position, text);
        });
    };

    // 1️⃣ 插入 main 方法
    const insertMain = vscode.commands.registerCommand('javaSnippet.insertMain', () => {
        const snippet = `
public static void main(String[] args) {
    System.out.println("Hello, World!");
}
`;
        insertAtCursor(snippet);
    });

    // 2️⃣ 插入 getter 和 setter 模板
    const insertGetterSetter = vscode.commands.registerCommand('javaSnippet.insertGetterSetter', () => {
        const snippet = `
private String name;

public String getName() {
    return name;
}

public void setName(String name) {
    this.name = name;
}
`;
        insertAtCursor(snippet);
    });

    // 3️⃣ 插入 class 模板
    const insertClass = vscode.commands.registerCommand('javaSnippet.insertClass', () => {
        const snippet = `
public class MyClass {
    private int id;
    private String name;

    public MyClass(int id, String name) {
        this.id = id;
        this.name = name;
    }

    public int getId() { return id; }
    public String getName() { return name; }

    public void setId(int id) { this.id = id; }
    public void setName(String name) { this.name = name; }
}
`;
        insertAtCursor(snippet);
    });

    context.subscriptions.push(insertMain, insertGetterSetter, insertClass);
}

export function deactivate() {}
