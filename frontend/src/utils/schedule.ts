export interface LiveCampusStatus {
  label: 'Open Now' | 'Lunch Break' | 'Closed';
  detail: string;
  isOpen: boolean;
  todayName: string;
}

export function getLiveCampusStatus(now = new Date()): LiveCampusStatus {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    weekday: 'long',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Monday';
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '10');
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
  const totalMinutes = hour * 60 + minute;

  if (weekday === 'Sunday') {
    return {
      label: 'Closed',
      detail: 'Opens Monday at 09:00 AM',
      isOpen: false,
      todayName: weekday,
    };
  }

  // Open: 09:00 (540) to 21:00 (1260), Lunch: 13:00 (780) to 14:00 (840)
  if (totalMinutes >= 780 && totalMinutes < 840) {
    return {
      label: 'Lunch Break',
      detail: 'Reopens today at 02:00 PM',
      isOpen: false,
      todayName: weekday,
    };
  }

  if (totalMinutes >= 540 && totalMinutes < 1260) {
    return {
      label: 'Open Now',
      detail: 'Closes today at 09:00 PM',
      isOpen: true,
      todayName: weekday,
    };
  }

  return {
    label: 'Closed',
    detail:
      totalMinutes < 540
        ? 'Opens today at 09:00 AM'
        : weekday === 'Saturday'
          ? 'Opens Monday at 09:00 AM'
          : 'Opens tomorrow at 09:00 AM',
    isOpen: false,
    todayName: weekday,
  };
}
