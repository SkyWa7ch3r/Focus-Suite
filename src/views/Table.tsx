import { IconName, ItemView, WorkspaceLeaf } from 'obsidian';
import React, { StrictMode } from 'react';
import { Root, createRoot } from 'react-dom/client';

export const VIEW_TYPE_TABLE = 'table-view';

export function Table() {
    return (
        <div>
            <h1>Table</h1>
            <div className=''>
                <p>This is a simple table component.</p>
            </div>
        </div>
    );
};
export class TableView extends ItemView {
    root: Root | null = null;

    constructor(leaf: WorkspaceLeaf) {
        super(leaf);
    }

    getViewType() {
        return VIEW_TYPE_TABLE;
    }

    getDisplayText() {
        return 'Focus-Suite: Table';
    }

    getIcon(): IconName {
        return 'table';
    }

    async onOpen() {
        this.root = createRoot(this.contentEl);
        this.root.render(
            <StrictMode>
                <Table />
            </StrictMode>
        );
    }

    async onClose() {
        this.root?.unmount();
    }
}
