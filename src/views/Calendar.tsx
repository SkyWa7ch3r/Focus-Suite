import { IconName, ItemView, WorkspaceLeaf } from 'obsidian';
import React, { StrictMode } from 'react';
import { Root, createRoot } from 'react-dom/client';

export const VIEW_TYPE_CALENDAR = 'calendar-view';

export function Calendar() {
    return (
        <div>
            <h1>Calendar</h1>
            <div className=''>
                <p>This is a simple calendar component.</p>
            </div>
        </div>
    );
};
export class CalendarView extends ItemView {
    root: Root | null = null;

    constructor(leaf: WorkspaceLeaf) {
        super(leaf);
    }

    getViewType() {
        return VIEW_TYPE_CALENDAR;
    }

    getDisplayText() {
        return 'Focus-Suite: Calendar';
    }

    getIcon(): IconName {
        return 'calendar';
    }

    async onOpen() {
        this.root = createRoot(this.contentEl);
        this.root.render(
            <StrictMode>
                <Calendar />
            </StrictMode>
        );
    }

    async onClose() {
        this.root?.unmount();
    }
}
