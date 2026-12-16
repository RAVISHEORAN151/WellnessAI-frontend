import fs from "node:fs";
import path from "node:path";

const structure = {
  "src": ["router.jsx"],
  "src/store": ["store.js","logsSlice.js","workoutsSlice.js","mealsSlice.js","goalsSlice.js","chatSlice.js","settingsSlice.js","authSlice.js","selectors.js"],
  "src/services": ["aiService.js","seedData.js"],
  "src/context": ["ThemeContext.jsx","ToastContext.jsx"],
  "src/hooks": ["useMediaQuery.js","useDebounce.js","useToast.js","useLocalStorage.js"],
  "src/utils": ["dateUtils.js","calc.js","constants.js"],
  "src/components/layout": ["AppLayout.jsx","Sidebar.jsx","MobileNav.jsx","Header.jsx","ProtectedRoute.jsx","ThemeToggle.jsx"],
  "src/components/ui": ["Button.jsx","Card.jsx","Input.jsx","Select.jsx","Modal.jsx","ConfirmDialog.jsx","ProgressBar.jsx","ProgressRing.jsx","Badge.jsx","Tabs.jsx","Skeleton.jsx","EmptyState.jsx","Toast.jsx","ErrorBoundary.jsx"],
  "src/components/dashboard": ["StatCard.jsx","StatCardRow.jsx","WeeklyActivityChart.jsx","SleepTrendChart.jsx","RecentActivityList.jsx","QuickActions.jsx","AssistantPreview.jsx","GoalMini.jsx"],
  "src/components/activity": ["ActivitySummary.jsx","StepsBarChart.jsx","WorkoutTable.jsx","WorkoutForm.jsx","StepsForm.jsx"],
  "src/components/sleep": ["SleepSummary.jsx","SleepAreaChart.jsx","SleepQualityRing.jsx","SleepForm.jsx"],
  "src/components/nutrition": ["CalorieDonut.jsx","MacroBars.jsx","WaterTracker.jsx","MealSection.jsx","MealForm.jsx"],
  "src/components/goals": ["GoalCard.jsx","GoalForm.jsx","GoalFilterTabs.jsx","StreakCalendar.jsx"],
  "src/components/assistant": ["ChatWindow.jsx","MessageBubble.jsx","ChatInput.jsx","TypingIndicator.jsx","SuggestionChips.jsx","InsightCard.jsx","WeeklyPlanCard.jsx"],
  "src/components/settings": ["ProfileForm.jsx","TargetsForm.jsx"],
  "src/pages": ["Login.jsx","Dashboard.jsx","Activity.jsx","Sleep.jsx","Nutrition.jsx","Goals.jsx","Assistant.jsx","Settings.jsx","NotFound.jsx"],
  ".": ["DATA_MODEL.md"],
};

let created = 0, skipped = 0;

for (const [dir, files] of Object.entries(structure)) {
  fs.mkdirSync(dir, { recursive: true });
  for (const f of files) {
    const p = path.join(dir, f);
    if (fs.existsSync(p)) { skipped++; continue; } 
    fs.writeFileSync(p, "");
    created++;
  }
}

console.log(`Done. Created ${created} files, skipped ${skipped} that already existed.`);