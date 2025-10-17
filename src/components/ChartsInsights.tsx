import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import { TrendingUp, TrendingDown, DollarSign, Sparkles, BarChart as BarChartIcon } from "lucide-react";
import { useEffect, useState } from "react";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

interface Transaction {
  id: string;
  type: "income" | "expense";
  amount: number;
  category: string;
  description: string;
  date: string;
}

interface ChartsInsightsProps {
  transactions: Transaction[];
}

const COLORS = ["#4a5d3e", "#e8dcc8", "#c5b7a5", "#f0a07c", "#8d9e7e", "#d4a574"];

export function ChartsInsights({ transactions }: ChartsInsightsProps) {
  // Get CSS variable colors
  const [colors, setColors] = useState({
    foreground: "#000000",
    mutedForeground: "#6b7280",
    card: "#ffffff",
    border: "#e5e7eb",
  });

  useEffect(() => {
    const updateColors = () => {
      const root = document.documentElement;
      const style = getComputedStyle(root);
      
      setColors({
        foreground: style.getPropertyValue('--foreground').trim() 
          ? `hsl(${style.getPropertyValue('--foreground').trim()})`
          : "#000000",
        mutedForeground: style.getPropertyValue('--muted-foreground').trim()
          ? `hsl(${style.getPropertyValue('--muted-foreground').trim()})`
          : "#6b7280",
        card: style.getPropertyValue('--card').trim()
          ? `hsl(${style.getPropertyValue('--card').trim()})`
          : "#ffffff",
        border: style.getPropertyValue('--border').trim()
          ? `hsl(${style.getPropertyValue('--border').trim()})`
          : "#e5e7eb",
      });
    };

    updateColors();
    
    // Watch for theme changes
    const observer = new MutationObserver(updateColors);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => observer.disconnect();
  }, []);

  // Calculate monthly income vs expenses
  const monthlyData = transactions.reduce((acc, transaction) => {
    const month = new Date(transaction.date).toLocaleDateString("en-US", {
      month: "short",
    });
    if (!acc[month]) {
      acc[month] = { month, income: 0, expenses: 0 };
    }
    if (transaction.type === "income") {
      acc[month].income += transaction.amount;
    } else {
      acc[month].expenses += transaction.amount;
    }
    return acc;
  }, {} as { [key: string]: { month: string; income: number; expenses: number } });

  const barData = Object.values(monthlyData);

  // Calculate category-wise expenses
  const expensesByCategory = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, transaction) => {
      acc[transaction.category] = (acc[transaction.category] || 0) + transaction.amount;
      return acc;
    }, {} as { [key: string]: number });

  const pieDataArray = Object.entries(expensesByCategory)
    .map(([name, value]) => ({
      name,
      value,
    }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 6);

  // Calculate insights
  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const topCategory = pieDataArray[0];
  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0;

  // Get last 7 days transactions
  const last7Days = transactions.filter((t) => {
    const transactionDate = new Date(t.date);
    const today = new Date();
    today.setHours(23, 59, 59, 999); // End of today
    const sevenDaysAgo = new Date(today);
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    sevenDaysAgo.setHours(0, 0, 0, 0); // Start of 7 days ago
    return transactionDate >= sevenDaysAgo && transactionDate <= today;
  });

  const weeklyExpenses = last7Days
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  // Chart.js data for Bar Chart
  const barChartData = {
    labels: barData.map((d) => d.month),
    datasets: [
      {
        label: "Income",
        data: barData.map((d) => d.income),
        backgroundColor: "#4a5d3e",
        borderRadius: 8,
        borderSkipped: false,
      },
      {
        label: "Expenses",
        data: barData.map((d) => d.expenses),
        backgroundColor: "#f0a07c",
        borderRadius: 8,
        borderSkipped: false,
      },
    ],
  };

  // Chart.js data for Pie Chart
  const pieChartData = {
    labels: pieDataArray.map((d) => d.name),
    datasets: [
      {
        data: pieDataArray.map((d) => d.value),
        backgroundColor: COLORS.slice(0, pieDataArray.length),
        borderWidth: 0,
      },
    ],
  };

  // Chart.js options
  const barChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top" as const,
        labels: {
          font: {
            size: 12,
          },
          color: colors.foreground,
        },
      },
      tooltip: {
        callbacks: {
          label: function (context: any) {
            let label = context.dataset.label || "";
            if (label) {
              label += ": ";
            }
            if (context.parsed.y !== null) {
              label += "₹" + context.parsed.y.toLocaleString("en-IN");
            }
            return label;
          },
        },
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        titleColor: '#ffffff',
        bodyColor: '#ffffff',
        padding: 12,
        cornerRadius: 12,
        displayColors: true,
        boxPadding: 6,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            size: 12,
          },
          color: colors.mutedForeground,
        },
      },
      y: {
        grid: {
          color: colors.border,
          drawBorder: false,
        },
        ticks: {
          font: {
            size: 12,
          },
          color: colors.mutedForeground,
        },
      },
    },
  };

  const pieChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: function (context: any) {
            const label = context.label || "";
            const value = context.parsed;
            const total = context.dataset.data.reduce((a: number, b: number) => a + b, 0);
            const percentage = ((value / total) * 100).toFixed(1);
            return `${label}: ₹${value.toLocaleString("en-IN")} (${percentage}%)`;
          },
        },
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        titleColor: '#ffffff',
        bodyColor: '#ffffff',
        padding: 12,
        cornerRadius: 12,
        displayColors: true,
        boxPadding: 6,
      },
    },
  };

  return (
    <div className="space-y-6">
      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Income vs Expenses */}
        <Card className="border-border shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl">Monthly Overview</CardTitle>
            <p className="text-sm text-muted-foreground">Income vs Expenses comparison</p>
          </CardHeader>
          <CardContent>
            {barData.length === 0 ? (
              <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <BarChartIcon className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>No data available</p>
                </div>
              </div>
            ) : (
              <div className="h-[300px]">
                <Bar data={barChartData} options={barChartOptions} />
              </div>
            )}
          </CardContent>
        </Card>

        {/* Category-wise Spending */}
        <Card className="border-border shadow-sm overflow-hidden">
          <CardHeader>
            <CardTitle className="text-xl">Spending by Category</CardTitle>
            <p className="text-sm text-muted-foreground">Top expense categories</p>
          </CardHeader>
          <CardContent>
            {pieDataArray.length === 0 ? (
              <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <DollarSign className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>No expense data available</p>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="h-[200px]">
                  <Pie data={pieChartData} options={pieChartOptions} />
                </div>
                
                {/* Legend */}
                <div className="grid grid-cols-2 gap-2">
                  {pieDataArray.map((entry, index) => (
                    <div key={`legend-${index}`} className="flex items-center gap-2">
                      <div
                        className="h-3 w-3 rounded-sm flex-shrink-0"
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      />
                      <span className="text-xs text-muted-foreground truncate">
                        {entry.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Weekly Insights */}
      <Card className="border-border shadow-sm bg-gradient-to-br from-primary/5 to-primary/0">
        <CardHeader>
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
              <Sparkles className="h-4 w-4 text-primary" />
            </div>
            <CardTitle className="text-xl">Weekly Insights</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Insight 1 */}
            <div className="p-4 rounded-xl bg-background/50 border border-border">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                <p className="text-sm text-muted-foreground">Savings Rate</p>
              </div>
              <p className="text-2xl tracking-tight text-foreground mb-1">
                {savingsRate.toFixed(1)}%
              </p>
              <p className="text-xs text-muted-foreground">
                {savingsRate >= 20 ? "Excellent saving habits!" : "Try to save more this month"}
              </p>
            </div>

            {/* Insight 2 */}
            <div className="p-4 rounded-xl bg-background/50 border border-border">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="h-5 w-5 text-orange-500" />
                <p className="text-sm text-muted-foreground">Top Category</p>
              </div>
              <p className="text-2xl tracking-tight text-foreground mb-1 truncate">
                {topCategory?.name || "N/A"}
              </p>
              <p className="text-xs text-muted-foreground">
                ₹{topCategory?.value.toLocaleString('en-IN') || 0} spent
              </p>
            </div>

            {/* Insight 3 */}
            <div className="p-4 rounded-xl bg-background/50 border border-border">
              <div className="flex items-center gap-2 mb-2">
                <TrendingDown className="h-5 w-5 text-blue-500" />
                <p className="text-sm text-muted-foreground">This Week</p>
              </div>
              <p className="text-2xl tracking-tight text-foreground mb-1">
                ₹{weeklyExpenses.toLocaleString('en-IN')}
              </p>
              <p className="text-xs text-muted-foreground">
                Spent in last 7 days
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
