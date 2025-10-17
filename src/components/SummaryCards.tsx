import { Card, CardContent } from "./ui/card";
import { TrendingUp, TrendingDown, Wallet } from "lucide-react";
import { motion } from "motion/react";

interface SummaryCardsProps {
  totalIncome: number;
  totalExpenses: number;
  currentBalance: number;
  allTimeIncome: number;
  allTimeExpenses: number;
  allTimeBalance: number;
  incomeChange: number;
  expensesChange: number;
  balanceChange: number;
}

export function SummaryCards({
  totalIncome,
  totalExpenses,
  currentBalance,
  allTimeIncome,
  allTimeExpenses,
  allTimeBalance,
  incomeChange,
  expensesChange,
  balanceChange,
}: SummaryCardsProps) {
  const cards = [
    {
      title: "Income (Last 30 Days)",
      amount: totalIncome,
      icon: TrendingUp,
      gradient: "from-green-500/10 to-green-500/5",
      iconBg: "bg-green-500/10",
      iconColor: "text-green-600 dark:text-green-500",
      textColor: "text-green-600 dark:text-green-500",
      allTime: allTimeIncome,
      change: incomeChange,
      changePositive: incomeChange >= 0,
    },
    {
      title: "Expenses (Last 30 Days)",
      amount: totalExpenses,
      icon: TrendingDown,
      gradient: "from-orange-500/10 to-orange-500/5",
      iconBg: "bg-orange-500/10",
      iconColor: "text-orange-500",
      textColor: "text-orange-500",
      allTime: allTimeExpenses,
      change: expensesChange,
      changePositive: expensesChange >= 0,
    },
    {
      title: "Balance (Last 30 Days)",
      amount: currentBalance,
      icon: Wallet,
      gradient: currentBalance >= 0 ? "from-blue-500/10 to-blue-500/5" : "from-red-500/10 to-red-500/5",
      iconBg: currentBalance >= 0 ? "bg-blue-500/10" : "bg-red-500/10",
      iconColor: currentBalance >= 0 ? "text-blue-500" : "text-red-500",
      textColor: currentBalance >= 0 ? "text-blue-500" : "text-red-500",
      allTime: allTimeBalance,
      change: balanceChange,
      changePositive: balanceChange >= 0,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className={`overflow-hidden border-border shadow-sm hover:shadow-md transition-all bg-gradient-to-br ${card.gradient}`}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-xl ${card.iconBg}`}>
                    <Icon className={`h-6 w-6 ${card.iconColor}`} />
                  </div>
                  <div className={`text-xs px-2 py-1 rounded-full ${
                    card.change === 0 
                      ? "bg-muted/50 text-muted-foreground"
                      : card.title.includes("Expenses")
                        ? card.changePositive 
                          ? "bg-orange-50 dark:bg-orange-950/30 text-orange-600 dark:text-orange-400"
                          : "bg-green-50 dark:bg-green-950/30 text-green-600 dark:text-green-400"
                        : card.changePositive 
                          ? "bg-green-50 dark:bg-green-950/30 text-green-600 dark:text-green-400" 
                          : "bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400"
                  }`}>
                    {card.change === 0 
                      ? 'No change' 
                      : card.change === 100 && card.amount > 0
                        ? 'New'
                        : `${card.changePositive ? '↑' : '↓'} ${Math.abs(card.change).toFixed(1)}%`
                    }
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground uppercase tracking-wider">
                    {card.title}
                  </p>
                  <p className={`text-3xl tracking-tight ${card.textColor}`}>
                    ₹{card.amount.toLocaleString('en-IN')}
                  </p>
                  <p className="text-xs text-muted-foreground mt-2">
                    All time: ₹{card.allTime.toLocaleString('en-IN')}
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}
