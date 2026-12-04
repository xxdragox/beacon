import { format } from 'date-fns';
import { DashboardCardProps } from '../../types/dashboard-cards';
import { EventCard } from '../EventCard';
import { readBoolean } from './card-config';
import { useTranslation } from '../../i18n';

/** Per-member calendar grid (default layout's main content). */
export function FamilyCalendarCard({ config, context }: DashboardCardProps) {
  const { t, dateLocale } = useTranslation();
  const { members, byMember, shared, other, todayEvents, onEventClick, selectedMemberFilter, toggleMemberFilter, isViewingToday, selectedDate } = context;
  const showOther = readBoolean(config, 'show_other', true);
  // Section title: a custom one from the card settings, else "Today's
  // Schedule" (or "Schedule · Wed, Oct 14" when paged to another day).
  const customTitle = typeof config.title === 'string' ? config.title.trim() : '';
  const title = customTitle || (isViewingToday
    ? t('dashboard.todaysSchedule')
    : t('dashboard.scheduleFor', { date: format(selectedDate, 'EEE, MMM d', { locale: dateLocale }) }));
  const heading = <h3 className="dash-sidebar-heading">{title}</h3>;

  const hasMemberCalendars = members.some(
    (m) => m.calendar_entity || (m.additional_calendar_entities?.length ?? 0) > 0,
  );

  if (!hasMemberCalendars) {
    // Fallback: flat event list when no members have calendars assigned
    return (
      <div className="dash-card-titled">
      {heading}
      <div className="dash-events-fallback">
        <div className="dashboard-events-scroll">
          {todayEvents.length === 0 ? (
            <div className="dashboard-empty">{t('dashboard.nothingScheduledOpen')}</div>
          ) : (
            <div className="dashboard-events-list">
              {todayEvents.map((event) => (
                <EventCard key={event.id} event={event} onClick={onEventClick} />
              ))}
            </div>
          )}
        </div>
      </div>
      </div>
    );
  }

  return (
    <div className="dash-card-titled">
    {heading}
    {shared.length > 0 && (
      <section className="dash-everyone-band" aria-label={t('dashboard.everyone')}>
        <span className="dash-everyone-label">{t('dashboard.everyone')}</span>
        <div className="dash-everyone-events">
          {shared.map((event) => (
            <EventCard key={event.id} event={event} onClick={onEventClick} />
          ))}
        </div>
      </section>
    )}
    <div className="dash-family-grid" style={{ '--member-count': members.length } as React.CSSProperties}>
      {members.map((member) => {
        const memberEvents = byMember.get(member.id) || [];
        const isSelected = selectedMemberFilter === member.id;
        return (
          <section key={member.id} className={`dash-member-col ${isSelected ? 'dash-member-col--selected' : ''}`}>
            <button
              type="button"
              className="dash-member-header dash-member-header--clickable"
              onClick={() => toggleMemberFilter(member.id)}
              aria-pressed={isSelected}
              aria-label={t('dashboard.filterChoresFor', { name: member.name })}
            >
              <span className="dash-member-name" style={{ color: member.color }}>
                {member.name}
              </span>
            </button>
            <div className="dash-member-events">
              {memberEvents.length === 0 ? (
                <div className="dash-member-empty">
                  {isViewingToday ? t('dashboard.nothingScheduledToday') : t('dashboard.nothingScheduledThisDay')}
                </div>
              ) : (
                memberEvents.map((event) => (
                  <EventCard key={event.id} event={event} onClick={onEventClick} />
                ))
              )}
            </div>
          </section>
        );
      })}
      {showOther && other.length > 0 && (
        <section className="dash-member-col dash-member-col--other">
          <div className="dash-member-header">
            <span className="dash-member-name">{t('dashboard.other')}</span>
          </div>
          <div className="dash-member-events">
            {other.map((event) => (
              <EventCard key={event.id} event={event} onClick={onEventClick} />
            ))}
          </div>
        </section>
      )}
    </div>
    </div>
  );
}
