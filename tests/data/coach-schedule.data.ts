import type { TimeSlot } from '../pages/CoachSchedulePage';

export const SLOT_DATA: TimeSlot = {
  startHour: '09',
  startMinute: '20',
  endHour: '10',
  endMinute: '23',
  date: '2026-06-10',
};

export const OVERLAPPING_SLOT_DATA: TimeSlot = {
  startHour: '09',
  startMinute: '20',
  endHour: '10',
  endMinute: '23',
  date: '2026-05-31', // Same date to trigger overlap
};

export const PAST_SLOT_DATA: TimeSlot = {
  startHour: '09',
  startMinute: '00',
  endHour: '10',
  endMinute: '00',
  date: '2020-01-01', // A date far in the past
};
