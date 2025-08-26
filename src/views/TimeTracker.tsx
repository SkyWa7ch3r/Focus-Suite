import { IconName, ItemView, WorkspaceLeaf } from 'obsidian';
import React, { StrictMode } from 'react';
import { Root, createRoot } from 'react-dom/client';

export const VIEW_TYPE_TIME_TRACKER = 'time-tracker-view';

export function TimeTracker() {
    return (
        <div>
            <h1>Time Tracker</h1>
            <div className=''>
                <p>This is a simple time tracker component.</p>
            </div>
        </div>
    );
};
export class TimeTrackerView extends ItemView {
    root: Root | null = null;

    constructor(leaf: WorkspaceLeaf) {
        super(leaf);
    }

    getViewType() {
        return VIEW_TYPE_TIME_TRACKER;
    }

    getDisplayText() {
        return 'Focus-Suite: Time Tracker';
    }

    getIcon(): IconName {
        return 'stopwatch';
    }

    async onOpen() {
        this.root = createRoot(this.contentEl);
        this.root.render(
            <StrictMode>
                <TimeTracker />
            </StrictMode>
        );
    }

    async onClose() {
        this.root?.unmount();
    }
}
