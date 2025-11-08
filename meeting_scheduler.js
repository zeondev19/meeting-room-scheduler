function timeToMinutes(timeStr) {
  const [h, m] = timeStr.split(":").map(Number);
  return h * 60 + m;
}
function scheduleMeetings(meetings) {
  const meetingsWithMinutes = meetings.map((m) => ({
    ...m,
    startMin: timeToMinutes(m.start),
    endMin: timeToMinutes(m.end),
  }));
  meetingsWithMinutes.sort((a, b) => a.endMin - b.endMin);
  const scheduled = [];
  let lastEnd = -1;
  for (const m of meetingsWithMinutes) {
    if (m.startMin >= lastEnd) {
      scheduled.push(m.id);
      lastEnd = m.endMin;
    }
  }
  return { scheduled, count: scheduled.length };
}

const inputMeetings = [
  { id: 1, start: "09:00", end: "10:30" },
  { id: 2, start: "09:45", end: "11:00" },
  { id: 3, start: "10:40", end: "12:00" },
  { id: 4, start: "13:00", end: "14:00" },
];

const result = scheduleMeetings(inputMeetings);
console.log(result);

module.exports = { scheduleMeetings };
