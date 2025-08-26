import { IconName, ItemView, WorkspaceLeaf } from 'obsidian';
import React, { StrictMode } from 'react';
import { Root, createRoot } from 'react-dom/client';

export const VIEW_TYPE_KANBAN = 'kanban-view';

export function Kanban() {
    return (
        <div>
            <h1>Kanban</h1>
            <div className=''>
                <p>This is a simple kanban component.</p>
            </div>
        </div>
    );
};
export class KanbanView extends ItemView {
    root: Root | null = null;

    constructor(leaf: WorkspaceLeaf) {
        super(leaf);
    }

    getViewType() {
        return VIEW_TYPE_KANBAN;
    }

    getDisplayText() {
        return 'Focus-Suite: Kanban';
    }

    getIcon(): IconName {
        return 'focus';
    }

    async onOpen() {
        this.root = createRoot(this.contentEl);
        this.root.render(
            <StrictMode>
                <Kanban />
            </StrictMode>
        );
    }

    async onClose() {
        this.root?.unmount();
    }
}
