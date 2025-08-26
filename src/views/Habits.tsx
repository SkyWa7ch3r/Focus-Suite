import { IconName, ItemView, WorkspaceLeaf } from 'obsidian';
import React, { StrictMode } from 'react';
import { Root, createRoot } from 'react-dom/client';

export const VIEW_TYPE_HABIT = 'habit-view';

export function HabitTracker() {
  return (
    <div>
      <h1>Habit Tracker</h1>
      <div className=''>
        <p>This is a simple habit tracker component.</p>
      </div>
    </div>
  );
};
export class HabitView extends ItemView {
  root: Root | null = null;

  constructor(leaf: WorkspaceLeaf) {
    super(leaf);
  }

  getViewType() {
    return VIEW_TYPE_HABIT;
  }

  getDisplayText() {
    return 'Focus-Suite: Habit Tracker';
  }

  getIcon(): IconName {
    return 'focus';
  }

  async onOpen() {
    this.root = createRoot(this.contentEl);
    this.root.render(
      <StrictMode>
        <HabitTracker />
      </StrictMode>
    );
  }

  async onClose() {
    this.root?.unmount();
  }
}
