import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Progress } from "./ui/progress";
import { Plus, Trash2, PlusCircle, PartyPopper, Trophy } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface BudgetGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
}

interface BudgetGoalsProps {
  goals: BudgetGoal[];
  onAddGoal: (goal: Omit<BudgetGoal, "id">) => void;
  onDeleteGoal: (id: string) => void;
  onUpdateGoal: (id: string, currentAmount: number) => void;
}

export function BudgetGoals({
  goals,
  onAddGoal,
  onDeleteGoal,
  onUpdateGoal,
}: BudgetGoalsProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [goalName, setGoalName] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  const [currentAmount, setCurrentAmount] = useState("");
  const [editingGoalId, setEditingGoalId] = useState<string | null>(null);
  const [addMoneyAmount, setAddMoneyAmount] = useState<{ [key: string]: string }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goalName || !targetAmount) return;

    const parsedTarget = parseFloat(targetAmount);
    const parsedCurrent = parseFloat(currentAmount) || 0;

    if (parsedTarget <= 0) {
      alert("Target amount must be greater than zero");
      return;
    }
    if (parsedCurrent < 0) {
      alert("Current amount cannot be negative");
      return;
    }

    onAddGoal({
      name: goalName,
      targetAmount: parsedTarget,
      currentAmount: parsedCurrent,
    });

    setGoalName("");
    setTargetAmount("");
    setCurrentAmount("");
    setIsAdding(false);
  };

  const handleAddMoney = (goalId: string, currentAmount: number) => {
    const amountToAdd = parseFloat(addMoneyAmount[goalId] || "0");
    if (amountToAdd <= 0) {
      alert("Please enter a valid amount greater than zero");
      return;
    }
    if (amountToAdd > 10000000) {
      alert("Amount seems too large. Please check the value.");
      return;
    }
    onUpdateGoal(goalId, currentAmount + amountToAdd);
    setAddMoneyAmount({ ...addMoneyAmount, [goalId]: "" });
    setEditingGoalId(null);
  };

  return (
    <Card className="border-border shadow-sm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl">Budget Goals</CardTitle>
          <Button
            onClick={() => setIsAdding(!isAdding)}
            size="sm"
            className="rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            <Plus className="h-4 w-4 mr-2" />
            <span className="hidden sm:inline">Add Goal</span>
            <span className="sm:hidden">Add</span>
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Add Goal Form */}
        <AnimatePresence>
          {isAdding && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
            >
              <form onSubmit={handleSubmit} className="p-6 rounded-xl bg-muted/20 border border-border space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="goal-name" className="text-sm">Goal Name</Label>
                  <Input
                    id="goal-name"
                    placeholder="e.g., Save for MacBook"
                    value={goalName}
                    onChange={(e) => setGoalName(e.target.value)}
                    className="rounded-xl bg-background"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="target-amount" className="text-sm">Target Amount</Label>
                    <Input
                      id="target-amount"
                      type="number"
                      placeholder="0"
                      value={targetAmount}
                      onChange={(e) => setTargetAmount(e.target.value)}
                      className="rounded-xl bg-background"
                      min="1"
                      max="100000000"
                      step="0.01"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="current-amount" className="text-sm">Current Amount</Label>
                    <Input
                      id="current-amount"
                      type="number"
                      placeholder="0"
                      value={currentAmount}
                      onChange={(e) => setCurrentAmount(e.target.value)}
                      className="rounded-xl bg-background"
                      min="0"
                      max="100000000"
                      step="0.01"
                    />
                  </div>
                </div>
                <div className="flex gap-3 pt-2">
                  <Button type="submit" className="flex-1 rounded-xl bg-primary hover:bg-primary/90">
                    Add Goal
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsAdding(false)}
                    className="flex-1 rounded-xl"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Goals List */}
        <div className="space-y-4">
          <AnimatePresence>
            {goals.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">
                No budget goals yet. Create your first goal to start tracking your progress.
              </p>
            ) : (
              goals.map((goal) => {
                const progress = Math.min(100, (goal.currentAmount / goal.targetAmount) * 100);
                const isCompleted = progress >= 100;
                return (
                  <motion.div
                    key={goal.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className={`p-5 rounded-xl border transition-all space-y-4 ${
                      isCompleted 
                        ? "bg-gradient-to-br from-green-50 to-primary/5 dark:from-green-950/20 dark:to-primary/5 border-green-300 dark:border-green-800" 
                        : "bg-muted/20 border-border hover:border-primary/30"
                    }`}
                  >
                    {/* Completed Badge */}
                    {isCompleted && (
                      <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: "spring", duration: 0.5 }}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-green-100 dark:bg-green-900/30 border border-green-300 dark:border-green-800"
                      >
                        <Trophy className="h-4 w-4 text-green-600 dark:text-green-400" />
                        <span className="text-sm text-green-700 dark:text-green-300">
                          🎉 Completed! Congrats, you did it!
                        </span>
                      </motion.div>
                    )}

                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="text-foreground">{goal.name}</h4>
                          {isCompleted && (
                            <PartyPopper className="h-4 w-4 text-green-600 dark:text-green-400" />
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          ₹{goal.currentAmount.toLocaleString('en-IN')} of ₹
                          {goal.targetAmount.toLocaleString('en-IN')}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => onDeleteGoal(goal.id)}
                          className="rounded-xl hover:bg-destructive/10 hover:text-destructive h-9 w-9"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Progress</span>
                        <span className={`px-2 py-0.5 rounded-full ${
                          isCompleted 
                            ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300" 
                            : "bg-primary/10 text-foreground"
                        }`}>
                          {progress.toFixed(0)}%
                        </span>
                      </div>
                      <Progress value={progress} className={`h-2.5 ${isCompleted ? "bg-green-200 dark:bg-green-900/50" : ""}`} />
                    </div>

                    {/* Add Money Section - Hide if completed */}
                    {!isCompleted && editingGoalId === goal.id ? (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="flex gap-2 pt-2"
                      >
                        <div className="relative flex-1">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">₹</span>
                          <Input
                            type="number"
                            placeholder="Enter amount"
                            value={addMoneyAmount[goal.id] || ""}
                            onChange={(e) =>
                              setAddMoneyAmount({
                                ...addMoneyAmount,
                                [goal.id]: e.target.value,
                              })
                            }
                            className="rounded-xl bg-background pl-8"
                            step="0.01"
                            min="0.01"
                            max="10000000"
                          />
                        </div>
                        <Button
                          onClick={() => handleAddMoney(goal.id, goal.currentAmount)}
                          className="rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground"
                          size="sm"
                        >
                          Add
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => {
                            setEditingGoalId(null);
                            setAddMoneyAmount({ ...addMoneyAmount, [goal.id]: "" });
                          }}
                          className="rounded-xl"
                          size="sm"
                        >
                          Cancel
                        </Button>
                      </motion.div>
                    ) : !isCompleted ? (
                      <Button
                        onClick={() => setEditingGoalId(goal.id)}
                        variant="outline"
                        className="w-full rounded-xl hover:bg-primary/5 hover:text-primary hover:border-primary/30 mt-2"
                        size="sm"
                      >
                        <PlusCircle className="h-4 w-4 mr-2" />
                        Add Money to Goal
                      </Button>
                    ) : (
                      <div className="text-center py-2 text-sm text-green-600 dark:text-green-400">
                        Goal achieved! 🎊
                      </div>
                    )}
                  </motion.div>
                );
              })
            )}
          </AnimatePresence>
        </div>
      </CardContent>
    </Card>
  );
}
