import { IconName, ItemView, WorkspaceLeaf } from 'obsidian';
import React, { StrictMode } from 'react';
import { Root, createRoot } from 'react-dom/client';

export const VIEW_TYPE_TIMELINE = 'timeline-view';

export function Timeline() {
    return (
        <div>
            <h1>Timeline</h1>
            <div className=''>
                <p>This is a simple timeline component.</p>
            </div>
        </div>
    );
};
export class TimelineView extends ItemView {
    root: Root | null = null;

    constructor(leaf: WorkspaceLeaf) {
        super(leaf);
    }

    getViewType() {
        return VIEW_TYPE_TIMELINE;
    }

    getDisplayText() {
        return 'Focus-Suite: Timeline';
    }

    getIcon(): IconName {
        return 'clock';
    }

    async onOpen() {
        this.root = createRoot(this.contentEl);
        this.root.render(
            <StrictMode>
                <Timeline />
            </StrictMode>
        );
    }

    async onClose() {
        this.root?.unmount();
    }
}
