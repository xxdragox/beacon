// @vitest-environment node
import { describe, it, expect } from 'vitest';
import { groupFamilyEvents } from './useFamilyEvents';
import type { CalendarEvent } from '../types';
import type { FamilyMember } from '../types/family';

const day = new Date(2026, 11, 4);

function ev(id: string, calendarId: string, hour: number): CalendarEvent {
  const start = new Date(2026, 11, 4, hour).toISOString();
  const end = new Date(2026, 11, 4, hour + 1).toISOString();
  return { id, title: id, start, end, allDay: false, calendarId, calendarName: calendarId, color: '#3b82f6' };
}

const members: FamilyMember[] = [
  { id: 'kid', name: 'Kid', avatar: '', color: '#f00', role: 'child', calendar_entity: 'calendar.kid', additional_calendar_entities: ['calendar.family'] },
  { id: 'dad', name: 'Dad', avatar: '', color: '#00f', role: 'parent', calendar_entity: 'calendar.dad' },
];

const events = [
  ev('dinner', 'calendar.family', 17),
  ev('breakfast', 'calendar.family', 8),
  ev('soccer', 'calendar.kid', 15),
  ev('gym', 'calendar.dad', 9),
  ev('trash', 'calendar.misc', 7),
];

describe('groupFamilyEvents shared calendars', () => {
  it('without shared calendars, a linked family calendar stays in that member column', () => {
    const result = { current: groupFamilyEvents(events, members, day) };
    expect(result.current.shared).toEqual([]);
    expect(result.current.byMember.get('kid')!.map((e) => e.id)).toEqual(['breakfast', 'soccer', 'dinner']);
  });

  it('puts shared-calendar events in `shared`, sorted, even when linked to a member', () => {
    const shared = ['calendar.family'];
    const result = { current: groupFamilyEvents(events, members, day, shared) };
    expect(result.current.shared.map((e) => e.id)).toEqual(['breakfast', 'dinner']);
    expect(result.current.byMember.get('kid')!.map((e) => e.id)).toEqual(['soccer']);
    expect(result.current.byMember.get('dad')!.map((e) => e.id)).toEqual(['gym']);
    expect(result.current.other.map((e) => e.id)).toEqual(['trash']);
  });

  it('pulls an unlinked shared calendar out of `other`', () => {
    const shared = ['calendar.misc'];
    const result = { current: groupFamilyEvents(events, members, day, shared) };
    expect(result.current.shared.map((e) => e.id)).toEqual(['trash']);
    expect(result.current.other).toEqual([]);
  });
});
