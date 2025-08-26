import { IconName, ItemView, WorkspaceLeaf } from 'obsidian';
import React, { StrictMode } from 'react';
import { Root, createRoot } from 'react-dom/client';

export const VIEW_TYPE_GANTT = 'gantt-view';

export function GanttChart() {
    return (
        <div>
            <h1>Gantt-Chart</h1>
            <div className=''>
                <p>This is a simple gantt chart component.</p>
            </div>
        </div>
    );
};
export class GanttView extends ItemView {
    root: Root | null = null;

    constructor(leaf: WorkspaceLeaf) {
        super(leaf);
    }

    getViewType() {
        return VIEW_TYPE_GANTT;
    }

    getDisplayText() {
        return 'Focus-Suite: Gantt-Chart';
    }

    getIcon(): IconName {
        return 'chart-bar';
    }

    async onOpen() {
        this.root = createRoot(this.contentEl);
        this.root.render(
            <StrictMode>
                <GanttChart />
            </StrictMode>
        );
    }

    async onClose() {
        this.root?.unmount();
    }
}
