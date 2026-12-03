import { CareerRoadmap, RoadmapTask } from '../types/career';

function formatICSDate(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    date.getFullYear().toString() +
    pad(date.getMonth() + 1) +
    pad(date.getDate()) +
    'T' +
    pad(date.getHours()) +
    pad(date.getMinutes()) +
    '00'
  );
}

function escapeICS(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

/**
 * Generates an RFC 5545 .ics calendar file from pending/in-progress CareerOS roadmap tasks
 * so students can import their AI study schedule into Google Calendar, Apple Calendar, or Outlook.
 */
export function buildRoadmapICS(roadmap: CareerRoadmap, studentName: string): string {
  const activeTasks = roadmap.tasks.filter((t) => t.status !== 'completed');
  const tasksToExport: RoadmapTask[] = activeTasks.length ? activeTasks : roadmap.tasks;

  // Anchor Week 1 to the upcoming Monday at 18:00 local time
  const now = new Date();
  const daysUntilMonday = ((1 - now.getDay() + 7) % 7) || 7;
  const baseMonday = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + daysUntilMonday,
    18,
    0,
    0
  );

  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//CareerOS//Weekly Action Plan//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${escapeICS(`CareerOS: ${roadmap.title}`)}`,
  ];

  const stamp = formatICSDate(now);

  tasksToExport.forEach((task, idx) => {
    const start = new Date(baseMonday);
    const weekOffsetDays = Math.max(0, task.weekNumber - 1) * 7;
    const intraWeekDayOffset = (idx % 3) * 2; // Spread across Mon/Wed/Fri
    start.setDate(start.getDate() + weekOffsetDays + intraWeekDayOffset);

    const end = new Date(start);
    const durationMinutes = Math.min(180, Math.max(45, task.estimatedHours * 30));
    end.setMinutes(end.getMinutes() + durationMinutes);

    lines.push('BEGIN:VEVENT');
    lines.push(`UID:careeros-${task.id}@careeros.app`);
    lines.push(`DTSTAMP:${stamp}`);
    lines.push(`DTSTART:${formatICSDate(start)}`);
    lines.push(`DTEND:${formatICSDate(end)}`);
    lines.push(`SUMMARY:${escapeICS(`[CareerOS W${task.weekNumber}] ${task.title}`)}`);
    lines.push(
      `DESCRIPTION:${escapeICS(
        `${task.description}\nStudent: ${studentName}\nType: ${task.taskType}${
          task.relatedSkill ? `\nSkill: ${task.relatedSkill}` : ''
        }\nEstimated effort: ${task.estimatedHours}h`
      )}`
    );
    lines.push('END:VEVENT');
  });

  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}

export function buildRoadmapMarkdown(roadmap: CareerRoadmap): string {
  const header = `# ${roadmap.title}\n\n- **Short-term goal:** ${roadmap.shortTermGoal}\n- **Long-term goal:** ${roadmap.longTermGoal}\n\n## Weekly Action Plan\n`;
  const rows = [...roadmap.tasks]
    .sort((a, b) => a.weekNumber - b.weekNumber)
    .map(
      (t) =>
        `- [${t.status === 'completed' ? 'x' : ' '}] **Week ${t.weekNumber}** (${t.taskType}, ~${t.estimatedHours}h): ${t.title} — ${t.description}`
    )
    .join('\n');
  return header + rows + '\n';
}

export function downloadTextFile(filename: string, content: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
