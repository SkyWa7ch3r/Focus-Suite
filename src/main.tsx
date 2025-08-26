import { App, Editor, WorkspaceLeaf, MarkdownView, Modal, Notice, Plugin, PluginSettingTab, Setting } from 'obsidian';
import { HabitView, VIEW_TYPE_HABIT } from './views/Habits'
import { HomeView, VIEW_TYPE_HOME } from './views/Home';
import { KanbanView, VIEW_TYPE_KANBAN } from './views/Kanban';
import { CalendarView, VIEW_TYPE_CALENDAR } from './views/Calendar';
import { TimelineView, VIEW_TYPE_TIMELINE } from './views/Timeline';
import { GanttView, VIEW_TYPE_GANTT } from './views/GanttChart';
import { TableView, VIEW_TYPE_TABLE } from './views/Table';
import { TimeTrackerView, VIEW_TYPE_TIME_TRACKER } from './views/TimeTracker';

// Remember to rename these classes and interfaces!

interface MyPluginSettings {
    mySetting: string;
}

const DEFAULT_SETTINGS: MyPluginSettings = {
    mySetting: 'default'
}

export default class MyPlugin extends Plugin {
    settings!: MyPluginSettings;

    async onload() {
        await this.loadSettings();

        this.registerView(VIEW_TYPE_HOME, (leaf: WorkspaceLeaf) => new HomeView(leaf));

        this.addCommand({
            id: 'open-home',
            name: 'Open Home',
            callback: async () => {
                // Create (or get) a leaf and set its view to our custom HabitView
                // const leaf = this.app.workspace.getLeaf(true);
                // await leaf.setViewState({ type: VIEW_TYPE_HOME, active: true });
                // this.app.workspace.revealLeaf(leaf);
                this.activateView(VIEW_TYPE_HOME);
            }
        });

        // This creates an icon in the left ribbon.
        const ribbonIconEl = this.addRibbonIcon('focus', 'Focus Suite', (evt: MouseEvent) => this.activateView(VIEW_TYPE_HOME));
        // Perform additional things with the ribbon
        ribbonIconEl.addClass('my-plugin-ribbon-class');

        // This adds a status bar item to the bottom of the app. Does not work on mobile apps.
        const statusBarItemEl = this.addStatusBarItem();
        statusBarItemEl.setText('Status Bar Text');

        // This adds a simple command that can be triggered anywhere
        this.addCommand({
            id: 'open-sample-modal-simple',
            name: 'Open sample modal (simple)',
            callback: () => {
                new SampleModal(this.app).open();
            }
        });
        // This adds an editor command that can perform some operation on the current editor instance
        this.addCommand({
            id: 'sample-editor-command',
            name: 'Sample editor command',
            // use a loose second parameter type because newer Obsidian types allow alternate ctx shapes
            editorCallback: (editor: Editor, _ctx: any) => {
                console.log(editor.getSelection());
                editor.replaceSelection('Sample Editor Command');
            }
        });
        // This adds a complex command that can check whether the current state of the app allows execution of the command
        this.addCommand({
            id: 'open-sample-modal-complex',
            name: 'Open sample modal (complex)',
            checkCallback: (checking: boolean) => {
                // Conditions to check
                const markdownView = this.app.workspace.getActiveViewOfType(MarkdownView);
                if (markdownView) {
                    // If checking is true, we're simply "checking" if the command can be run.
                    // If checking is false, then we want to actually perform the operation.
                    if (!checking) {
                        new SampleModal(this.app).open();
                    }

                    // This command will only show up in Command Palette when the check function returns true
                    return true;
                }
            }
        });

        // Register additional views
        this.registerView(VIEW_TYPE_KANBAN, (leaf: WorkspaceLeaf) => new KanbanView(leaf));
        this.registerView(VIEW_TYPE_CALENDAR, (leaf: WorkspaceLeaf) => new CalendarView(leaf));
        this.registerView(VIEW_TYPE_TIMELINE, (leaf: WorkspaceLeaf) => new TimelineView(leaf));
        this.registerView(VIEW_TYPE_GANTT, (leaf: WorkspaceLeaf) => new GanttView(leaf));
        this.registerView(VIEW_TYPE_TABLE, (leaf: WorkspaceLeaf) => new TableView(leaf));
        this.registerView(VIEW_TYPE_HABIT, (leaf: WorkspaceLeaf) => new HabitView(leaf));
        this.registerView(VIEW_TYPE_TIME_TRACKER, (leaf: WorkspaceLeaf) => new TimeTrackerView(leaf));

        // Commands to open the additional views
        this.addCommand({ id: 'open-kanban', name: 'Open Kanban', callback: () => this.activateView(VIEW_TYPE_KANBAN) });
        this.addCommand({ id: 'open-calendar', name: 'Open Calendar', callback: () => this.activateView(VIEW_TYPE_CALENDAR) });
        this.addCommand({ id: 'open-timeline', name: 'Open Timeline', callback: () => this.activateView(VIEW_TYPE_TIMELINE) });
        this.addCommand({ id: 'open-gantt-chart', name: 'Open Gantt-Chart', callback: () => this.activateView(VIEW_TYPE_GANTT) });
        this.addCommand({ id: 'open-table', name: 'Open Table', callback: () => this.activateView(VIEW_TYPE_TABLE) });
        this.addCommand({ id: 'open-habit-tracker', name: 'Open Habit Tracker', callback: () => this.activateView(VIEW_TYPE_HABIT) });
        this.addCommand({ id: 'open-time-tracker', name: 'Open Time Tracker', callback: () => this.activateView(VIEW_TYPE_TIME_TRACKER) });

        // This adds a settings tab so the user can configure various aspects of the plugin
        this.addSettingTab(new SampleSettingTab(this.app, this));

        // If the plugin hooks up any global DOM events (on parts of the app that doesn't belong to this plugin)
        // Using this function will automatically remove the event listener when this plugin is disabled.
        this.registerDomEvent(document, 'click', (evt: MouseEvent) => {
            console.log('click', evt);
        });

        // When registering intervals, this function will automatically clear the interval when the plugin is disabled.
        this.registerInterval(window.setInterval(() => console.log('setInterval'), 5 * 60 * 1000));
    }

    onunload() {

    }

    async loadSettings() {
        this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
    }

    async saveSettings() {
        await this.saveData(this.settings);
    }

    private async activateView(type: string) {
        // Reuse existing leaf if open
        let leaf = this.app.workspace.getLeavesOfType(type)[0];
        if (!leaf) {
            // Create a new main-area tab
            leaf = this.app.workspace.getLeaf(true);
            // IMPORTANT: include `state: {}` and await
            await leaf.setViewState({ type: type, state: {}, active: true });
        } else {
            await leaf.setViewState({ type: type, state: {}, active: true });
        }

        // Bring it to front
        this.app.workspace.revealLeaf(leaf);
    }
}

class SampleModal extends Modal {
    constructor(app: App) {
        super(app);
    }

    onOpen() {
        const { contentEl } = this;
        contentEl.setText('Woah!');
    }

    onClose() {
        const { contentEl } = this;
        contentEl.empty();
    }
}

class SampleSettingTab extends PluginSettingTab {
    plugin: MyPlugin;

    constructor(app: App, plugin: MyPlugin) {
        super(app, plugin);
        this.plugin = plugin;
    }

    display(): void {
        const { containerEl } = this;

        containerEl.empty();

        new Setting(containerEl)
            .setName('Setting #1')
            .setDesc('It\'s a secret')
            .addText(text => text
                .setPlaceholder('Enter your secret')
                .setValue(this.plugin.settings.mySetting)
                .onChange(async (value) => {
                    this.plugin.settings.mySetting = value;
                    await this.plugin.saveSettings();
                }));
    }
}
