export const fallbackInsight = ({ summary }) => {
  const { weakest, stepsChangePct } = summary;
  const habit = weakest
    ? `${weakest.label} is your weakest habit this week, at ${weakest.pct}% of target.`
    : "Log a few days to see your trends.";
  const change = stepsChangePct === null
    ? ""
    : ` Steps are ${stepsChangePct >= 0 ? "up" : "down"} ${Math.abs(stepsChangePct)}% on last week.`;
  return habit + change;
};

const TIPS = {
  steps: ["Take a 20 minute walk", "Walk after meals"],
  sleepHours: ["Set a fixed bedtime", "Put screens away 30 minutes before bed"],
  waterGlasses: ["Keep a bottle nearby", "Drink a glass with each meal"],
  exerciseMin: ["Do 30 minutes of movement", "Start gently and build up"],
};

export const fallbackPlan = ({ today, summary }) => {
  const [activity, tip] = TIPS[summary.weakest?.key ?? "steps"];
  return Array.from({ length: 7 }, (_, i) => ({
    day: new Date(Date.parse(today) + i * 86400000)
      .toLocaleDateString("en-IN", { weekday: "short", timeZone: "UTC" }),
    activity,
    tip,
  }));
};