import { useState, useEffect, useMemo } from 'react';
import { isSameDay, startOfDay, addDays, parseISO } from 'date-fns';
import { CalendarEvent, WeatherData } from '../types';
import { FamilyMember } from '../types/family';
import { useFamilyEvents } from '../hooks/useFamilyEvents';
import { useMealPlans } from '../hooks/useMealPlans';
import { occurrenceIsFor } from '../hooks/useChoreDay';
import type { ChoreOccurrence } from '../api/chore-schedule';
import { useDashboardLayout } from '../hooks/useDashboardLayout';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { cardRegistry } from './cards/registry';
import { DashboardRegionEditor } from './cards/DashboardRegionEditor';
import { DashboardGridStack } from './cards/DashboardGridStack';
import { DashboardViewTabs } from './cards/DashboardViewTabs';
import { ClockWeatherCard } from './cards/ClockWeatherCard';
import { FamilyCalendarCard } from './cards/FamilyCalendarCard';
import { AgendaTodayCard } from './cards/AgendaTodayCard';
import { AgendaWeekCard } from './cards/AgendaWeekCard';
import { MenuCard } from './cards/MenuCard';
import { TasksCard } from './cards/TasksCard';
import type { TaskmateUser } from '../types/taskmate';
import { DashboardCard, DashboardCardContext, DashboardRegionLayout, TodoItem } from '../types/dashboard-cards';
import { useTranslation } from '../i18n';

export type { TodoItem } from '../types/dashboard-cards';

interface DashboardViewProps {
  events: CalendarEvent[];
  weather: WeatherData | null;
  /** Today's chore occurrences (plus overdue) for everyone. */
  choreItems: ChoreOccurrence[];
  today: string;
  onToggleChoreItem: (item: ChoreOccurrence, creditMemberId?: string) => void;
  todoItems?: TodoItem[];
  onToggleTodo?: (uid: string, currentStatus: string, listId?: string) => void;
  onWeatherClick?: () => void;
  onEventClick?: (event: CalendarEvent) => void;
  members?: FamilyMember[];
  /** Calendar ids shown in the "Everyone" band instead of a member column. */
  sharedCalendars?: string[];
  taskmateUsers?: TaskmateUser[];
  layout?: 'default' | 'classic' | 'compact';
  advancedDashboard?: boolean;
  timeFormat: '12h' | '24h';
  selectedDate: Date;
  onSelectedDateChange: (date: Date) => void;
}

function renderCard(card: DashboardCard, context: DashboardCardContext) {
  const definition = cardRegistry[card.type];
  if (!definition) return null;
  const Component = definition.component;
  return <Component key={card.id} config={card.config} context={context} />;
}

const EMPTY_IDS: string[] = [];

export function DashboardView({
  events,
  weather,
  choreItems,
  today,
  onToggleChoreItem,
  todoItems = [],
  onToggleTodo,
  onWeatherClick,
  onEventClick,
  members = [],
  sharedCalendars = EMPTY_IDS,
  taskmateUsers = [],
  layout = 'default',
  advancedDashboard = false,
  timeFormat,
  selectedDate,
  onSelectedDateChange,
}: DashboardViewProps) {
  const { t } = useTranslation();
  const [now, setNow] = useState(new Date());
  const [selectedMemberFilter, setSelectedMemberFilter] = useState<string | null>(null);
  const [editMode, setEditMode] = useState(false);

  const toggleMemberFilter = (memberId: string) => {
    setSelectedMemberFilter((prev) => (prev === memberId ? null : memberId));
  };

  const goToPreviousDay = () => onSelectedDateChange(addDays(selectedDate, -1));
  const goToNextDay = () => onSelectedDateChange(addDays(selectedDate, 1));
  const goToToday = () => onSelectedDateChange(startOfDay(new Date()));
  const isViewingToday = isSameDay(selectedDate, startOfDay(now));

  const filteredChoreItems = selectedMemberFilter
    ? choreItems.filter((o) => occurrenceIsFor(o, selectedMemberFilter))
    : choreItems;

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const { byMember, shared, other } = useFamilyEvents(events, members, selectedDate, sharedCalendars);
  const { todaysMenu, weekMenu } = useMealPlans();
  const { layout: regions, updateLayout, views, activeViewId, setActiveViewId, addView, renameView, removeView } = useDashboardLayout(layout);

  // Matches the stacked, page-scrolling layout in dashboard.css. Regions there
  // have no fixed height, so their grids can't stretch rows to fill it.
  const isSmallScreen = useMediaQuery('(max-width: 768px)');
  const fillHeight = layout !== 'compact' && !isSmallScreen;
  // dashboard.css collapses regions with nothing to show, except while editing.
  const editingClass = editMode ? ' dashboard--editing' : '';

  const updateRegion = (region: keyof DashboardRegionLayout, cards: DashboardCard[]) => {
    updateLayout({ ...regions, [region]: cards });
  };

  // Events for the currently selected day, used by the "other" / fallback view
  const todayEvents = useMemo(() => {
    return events
      .filter((e) => isSameDay(startOfDay(parseISO(e.start)), selectedDate))
      .sort((a, b) => a.start.localeCompare(b.start));
  }, [events, selectedDate]);

  // Group the next 7 days of events for the Classic "This Week" column
  // (starts tomorrow — today is covered by the Today column)
  const weekEvents = useMemo(() => {
    const start = addDays(startOfDay(new Date()), 1);
    return Array.from({ length: 7 }, (_, i) => {
      const day = addDays(start, i);
      const dayEvents = events
        .filter((e) => isSameDay(startOfDay(parseISO(e.start)), day))
        .sort((a, b) => a.start.localeCompare(b.start));
      return { day, events: dayEvents };
    });
  }, [events]);

  const context: DashboardCardContext = {
    now,
    timeFormat,
    events,
    weather,
    onWeatherClick,
    onEventClick,
    members,
    selectedMemberFilter,
    toggleMemberFilter,
    byMember,
    shared,
    other,
    selectedDate,
    isViewingToday,
    goToPreviousDay,
    goToNextDay,
    goToToday,
    todayEvents,
    weekEvents,
    todaysMenu,
    weekMenu,
    todoItems,
    onToggleTodo,
    taskmateUsers,
    choreItems: filteredChoreItems,
    today,
    onToggleChoreItem,
  };

  // The legacy composition deliberately bypasses cards, GridStack, persisted
  // widget layouts, and edit mode. This preserves the pre-modular dashboard
  // until Advanced Dashboard is explicitly enabled in Appearance settings.
  if (!advancedDashboard) {
    if (layout === 'classic') {
      return (
        <div className="dashboard dashboard--classic">
          <ClockWeatherCard config={{}} context={context} />
          <main className="dash-classic">
            <AgendaTodayCard config={{}} context={context} />
            <AgendaWeekCard config={{}} context={context} />
            <aside className="dash-classic-col dash-classic-sidebar">
              <MenuCard config={{}} context={context} />
              <TasksCard config={{}} context={context} />
            </aside>
          </main>
        </div>
      );
    }

    return (
      <div className={`dashboard dashboard--${layout}`}>
        <ClockWeatherCard config={{}} context={context} />
        <main className="dash-main">
          <FamilyCalendarCard config={{}} context={context} />
        </main>
        <aside className="dash-sidebar">
          <MenuCard config={{}} context={context} />
          <TasksCard config={{}} context={context} />
        </aside>
      </div>
    );
  }

  // ─── Classic: clock + three agenda columns (Today | This Week | Tasks) ───
  if (layout === 'classic') {
    return (
      <div className="dashboard dashboard--classic dashboard--advanced">
        <button type="button" className="dash-edit-toggle" onClick={() => setEditMode((v) => !v)}>
          {editMode ? t('common.done') : t('dashboard.editDashboard')}
        </button>
        <div className="dash-topbar-region">
          {(views.length > 1 || editMode) && (
            <DashboardViewTabs
              views={views}
              activeViewId={activeViewId}
              editMode={editMode}
              onSelect={setActiveViewId}
              onAdd={addView}
              onRename={renameView}
              onRemove={removeView}
            />
          )}
            <DashboardGridStack
              region="topbar"
              cards={regions.topbar}
              context={context}
              editMode={editMode}
              onChange={(c) => updateRegion('topbar', c)}
            />
        </div>
        <main className="dash-classic">
          {editMode ? (
            <DashboardRegionEditor region="main" cards={regions.main} context={context} onChange={(c) => updateRegion('main', c)} resizable={false} />
          ) : (
            regions.main.map((card) => renderCard(card, context))
          )}
          <aside className="dash-classic-col dash-classic-sidebar">
            <DashboardGridStack
              region="sidebar"
              cards={regions.sidebar}
              context={context}
              editMode={editMode}
              fillHeight={fillHeight}
              onChange={(c) => updateRegion('sidebar', c)}
            />
          </aside>
        </main>
      </div>
    );
  }

  return (
    <div className={`dashboard dashboard--${layout} dashboard--advanced${editingClass}`}>
      {/* ─── TOP BAR: Time + Date + Weather ─── */}
      <button type="button" className="dash-edit-toggle" onClick={() => setEditMode((v) => !v)}>
        {editMode ? t('common.done') : t('dashboard.editDashboard')}
      </button>
      <div className="dash-topbar-region">
        {(views.length > 1 || editMode) && (
          <DashboardViewTabs
            views={views}
            activeViewId={activeViewId}
            editMode={editMode}
            onSelect={setActiveViewId}
            onAdd={addView}
            onRename={renameView}
            onRemove={removeView}
          />
        )}
        <DashboardGridStack
          region="topbar"
          cards={regions.topbar}
          context={context}
          editMode={editMode}
          onChange={(c) => updateRegion('topbar', c)}
        />
      </div>

      {/* ─── MAIN: Per-member calendar columns ─── */}
      <main className="dash-main">
        <DashboardGridStack
          region="main"
          cards={regions.main}
          context={context}
          editMode={editMode}
          fillHeight={fillHeight}
          onChange={(c) => updateRegion('main', c)}
        />
      </main>

      {/* ─── SIDEBAR: Menu + Tasks + Chores ─── */}
      <aside className="dash-sidebar">
        <DashboardGridStack
          region="sidebar"
          cards={regions.sidebar}
          context={context}
          editMode={editMode}
          fillHeight={fillHeight}
          onChange={(c) => updateRegion('sidebar', c)}
        />
      </aside>
    </div>
  );
}
