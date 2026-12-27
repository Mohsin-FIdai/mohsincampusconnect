export function getTodayISO() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function isAssignmentOverdue(assignment) {
  if (!assignment || assignment.status === 'Completed') {
    return false;
  }
  return assignment.dueDate < getTodayISO();
}

export function getAssignmentDisplayStatus(assignment) {
  if (assignment.status === 'Completed') return 'Completed';
  if (isAssignmentOverdue(assignment)) return 'Overdue';
  return 'Pending';
}

export function formatReadableDate(dateStr) {
  if (!dateStr) return '';
  const [year, month, day] = dateStr.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function calculateSessionHours(startTime, endTime) {
  if (!startTime || !endTime) return 0;
  const [startH, startM] = startTime.split(':').map(Number);
  const [endH, endM] = endTime.split(':').map(Number);
  const diffMinutes = endH * 60 + endM - (startH * 60 + startM);
  return diffMinutes > 0 ? diffMinutes / 60 : 0;
}

export function calculateTotalStudyHours(sessions) {
  const total = sessions.reduce(
    (sum, session) => sum + calculateSessionHours(session.startTime, session.endTime),
    0
  );
  return Math.round(total * 10) / 10;
}
