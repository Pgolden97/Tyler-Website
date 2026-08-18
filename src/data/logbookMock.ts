/*
DEMO DATA ONLY

All logbook entries below are fictional placeholders for the
cinematic hour-building sequence. They are not real flights.
*/

export const southeastAirports = [
  "KJQF",
  "KCLT",
  "KAVL",
  "KGSO",
  "KRDU",
  "KGSP",
  "KCHS",
  "KMYR",
  "KILM",
  "KHKY",
  "KINT",
  "KCAE",
] as const;

export type LogbookEntry = {
  date: string;
  aircraft: string;
  from: string;
  to: string;
  total: number;
  pic: number;
  day: number;
  night: number;
};

const aircraftCycle = ["PA-28", "DA40", "C172", "DA42", "PA-44"] as const;

function pad(value: number): string {
  return value.toString().padStart(2, "0");
}

function buildEntries(): LogbookEntry[] {
  const entries: LogbookEntry[] = [];
  let calendarMonth = 3;
  let calendarDay = 4;
  let calendarYear = 2027;

  for (let i = 0; i < 96; i += 1) {
    const from = southeastAirports[i % southeastAirports.length];
    const toCandidate = southeastAirports[(i * 3 + 5) % southeastAirports.length];
    const to =
      toCandidate === from
        ? southeastAirports[(i + 1) % southeastAirports.length]
        : toCandidate;
    const total = Number((1.1 + ((i * 7) % 17) / 10).toFixed(1));
    const nightHours = Number(
      (i % 4 === 0 ? Math.min(total, 0.6 + (i % 3) * 0.2) : 0).toFixed(1),
    );
    const dayHours = Number((total - nightHours).toFixed(1));

    calendarDay += 1 + (i % 2);
    if (calendarDay > 28) {
      calendarDay = 2;
      calendarMonth += 1;
    }
    if (calendarMonth > 12) {
      calendarMonth = 1;
      calendarYear += 1;
    }

    entries.push({
      date: `${pad(calendarMonth)}/${pad(calendarDay)}/${calendarYear}`,
      aircraft: aircraftCycle[i % aircraftCycle.length],
      from,
      to,
      total,
      pic: total,
      day: dayHours,
      night: nightHours,
    });
  }

  return entries;
}

export const logbookEntries = buildEntries();

export const featuredLogbookEntry = logbookEntries[18];
