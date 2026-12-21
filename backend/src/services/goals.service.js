const percent = (value, target) =>
  target ? Math.min(100, Math.max(0, Math.round((value / target) * 100))) : 0;

export const withProgress = (goal, stats) => {
  const value = stats[goal.metric] ?? 0;
  const pct = percent(value, goal.target);
  const status = pct >= 100 ? "Completed" : pct < 40 ? "Needs attention" : "In progress";
  return { ...goal, value, pct, status };
};