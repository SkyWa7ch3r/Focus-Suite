import { ItemView, WorkspaceLeaf } from 'obsidian';
import React, { StrictMode, useState } from 'react';
import { Root, createRoot } from 'react-dom/client';
import { Kanban } from './Kanban';
import { Calendar } from './Calendar';
import { Timeline } from './Timeline';
import { GanttChart } from './GanttChart';
import { Table } from './Table';
import { HabitTracker } from './Habits';
import { TimeTracker } from './TimeTracker';

export const VIEW_TYPE_HOME = 'home-view';

export function Home() {
  const [activeView, setActiveView] = useState<React.ReactNode>();

  return (
    <div className='flex row h-full'>
      <nav className='flex-[0.15]'>
        <ul className='w-full flex flex-col justify-center items-center gap-4 py-4 focus-suite-nav'>
          <li>
            <button className='' onClick={() => setActiveView(<Kanban />)}>Kanban Board</button>
          </li>
          <li>
            <button onClick={() => setActiveView(<Calendar />)}>Calendar</button>
          </li>
          <li>
            <button onClick={() => setActiveView(<Timeline />)}>Timeline</button>
          </li>
          <li>
            <button onClick={() => setActiveView(<GanttChart />)}>Gantt Chart</button>
          </li>
          <li>
            <button onClick={() => setActiveView(<Table />)}>Table</button>
          </li>
          <li>
            <button onClick={() => setActiveView(<HabitTracker />)}>Habit Tracker</button>
          </li>
          <li>
            <button onClick={() => setActiveView(<TimeTracker />)}>Time Tracker</button>
          </li>
        </ul>
      </nav>
      <div className='flex-1 p-4'>
        {activeView || <p>Please select a view from the menu.</p>}
      </div>
    </div>
  );
}

export class HomeView extends ItemView {
  root: Root | null = null;

  constructor(leaf: WorkspaceLeaf) {
    super(leaf);
  }

  getViewType() {
    return VIEW_TYPE_HOME;
  }

  getDisplayText() {
    return 'Focus-Suite: Home';
  }

  getIcon() {
    return 'focus';
  }

  async onOpen() {
    this.root = createRoot(this.contentEl);
    this.root.render(
      <StrictMode>
        <Home />
      </StrictMode>
    );
  }

  async onClose() {
    this.root?.unmount();
  }
}

