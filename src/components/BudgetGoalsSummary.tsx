import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";
import { Target, TrendingUp, Trophy } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "./ui/button";

interface BudgetGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
}

interface BudgetGoalsSummaryProps {
  goals: BudgetGoal[];
  onNavigateToGoals: () => void;
}

export function BudgetGoalsSummary({ goals, onNavigateToGoals }: BudgetGoalsSummaryProps) {
  const totalGoalsAmount = goals.reduce((sum, g) => sum + g.targetAmount, 0);
  const totalSavedAmount = goals.reduce((sum, g) => sum + g.currentAmount, 0);
  const overallProgress = totalGoalsAmount > 0 ? (totalSavedAmount / totalGoalsAmount) * 100 : 0;
  const completedGoals = goals.filter(g => (g.currentAmount / g.targetAmount) * 100 >= 100).length;

  return (
    <Card className="overflow-hidden border-border shadow-sm hover:shadow-md transition-all">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className="p-2.5 rounded-xl bg-primary/10 flex-shrink-0">
              <Target className="h-5 w-5 text-primary" />
            </div>
            <div className="min-w-0 flex-1">
              <CardTitle className="text-lg">Savings Goals</CardTitle>
              <p className="text-xs text-muted-foreground mt-0.5">
                Track your targets
              </p>
            </div>
          </div>
          {completedGoals > 0 && (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-100 dark:bg-green-900/30 border border-green-300 dark:border-green-800 flex-shrink-0">
              <Trophy className="h-3.5 w-3.5 text-green-600 dark:text-green-400" />
              <span className="text-xs text-green-700 dark:text-green-300 whitespace-nowrap">
                {completedGoals} done
              </span>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-5">
        {goals.length === 0 ? (
          <div className="text-center py-6">
            <div className="mx-auto w-12 h-12 rounded-full bg-muted/50 flex items-center justify-center mb-3">
              <Target className="h-6 w-6 text-muted-foreground" />
            </div>
            <p className="text-sm text-muted-foreground mb-4">No savings goals yet</p>
            <Button onClick={onNavigateToGoals} variant="outline" size="sm" className="rounded-xl">
              <Target className="h-4 w-4 mr-2" />
              Create First Goal
            </Button>
          </div>
        ) : (
          <>
            {/* Overall Progress */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Overall Progress</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 font-medium">
                  {overallProgress.toFixed(0)}%
                </span>
              </div>
              <Progress value={Math.min(100, overallProgress)} className="h-2" />
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">
                  ₹{totalSavedAmount.toLocaleString('en-IN')}
                </span>
                <span className="text-muted-foreground">
                  of ₹{totalGoalsAmount.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Active Goals Count */}
            <div className="grid grid-cols-3 gap-3 py-3 border-y border-border">
              <div className="text-center">
                <p className="text-xl tracking-tight text-primary">{goals.length}</p>
                <p className="text-[10px] text-muted-foreground mt-0.5 leading-tight">Active</p>
              </div>
              <div className="text-center">
                <p className="text-xl tracking-tight text-green-600 dark:text-green-400">
                  {completedGoals}
                </p>
                <p className="text-[10px] text-muted-foreground mt-0.5 leading-tight">Done</p>
              </div>
              <div className="text-center">
                <p className="text-xl tracking-tight text-orange-600 dark:text-orange-400">
                  {goals.length - completedGoals}
                </p>
                <p className="text-[10px] text-muted-foreground mt-0.5 leading-tight">Progress</p>
              </div>
            </div>

            {/* Top 3 Goals Preview */}
            {goals.length > 0 && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <p className="text-xs text-muted-foreground">Recent Goals</p>
                  {goals.length > 3 && (
                    <Button
                      onClick={onNavigateToGoals}
                      variant="ghost"
                      size="sm"
                      className="text-[10px] h-6 px-2 rounded-lg hover:bg-primary/5 hover:text-primary"
                    >
                      View All
                    </Button>
                  )}
                </div>
                {goals.slice(0, 3).map((goal, index) => {
                  const progress = Math.min(100, (goal.currentAmount / goal.targetAmount) * 100);
                  const isCompleted = progress >= 100;
                  return (
                    <motion.div
                      key={goal.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className={`text-xs flex-1 truncate ${isCompleted ? 'text-green-600 dark:text-green-400' : 'text-foreground'}`}>
                          {isCompleted && "✓ "}{goal.name}
                        </span>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded-full flex-shrink-0 ${
                          isCompleted 
                            ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300" 
                            : "bg-muted text-muted-foreground"
                        }`}>
                          {progress.toFixed(0)}%
                        </span>
                      </div>
                      <Progress value={progress} className="h-1" />
                    </motion.div>
                  );
                })}
              </div>
            )}

            {/* View All Button */}
            {goals.length > 3 && (
              <Button
                onClick={onNavigateToGoals}
                variant="outline"
                size="sm"
                className="w-full rounded-xl hover:bg-primary/5 hover:text-primary hover:border-primary/30 text-xs"
              >
                View All {goals.length} Goals
              </Button>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
