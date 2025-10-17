import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

// Register Chart.js components
ChartJS.register(ArcElement, Tooltip, Legend);

interface FinancialHealthWidgetProps {
  healthScore: number;
  amount: number;
  changePercentage: number;
}

export function FinancialHealthWidget({
  healthScore,
  amount,
  changePercentage,
}: FinancialHealthWidgetProps) {
  // Clamp health score between 0 and 100
  const clampedScore = Math.max(0, Math.min(100, healthScore));
  
  const COLORS = ["#5fb381", "#f0a07c"];

  // Determine status based on health score
  const getStatus = () => {
    if (clampedScore >= 50) return { text: "Excellent", color: "text-green-600 dark:text-green-400", bg: "bg-green-50 dark:bg-green-950/30" };
    if (clampedScore >= 30) return { text: "Good", color: "text-primary", bg: "bg-primary/10" };
    if (clampedScore >= 15) return { text: "Fair", color: "text-orange-600 dark:text-orange-400", bg: "bg-orange-50 dark:bg-orange-950/30" };
    return { text: "Needs Attention", color: "text-red-600 dark:text-red-400", bg: "bg-red-50 dark:bg-red-950/30" };
  };

  const status = getStatus();

  // Chart.js data for Doughnut Chart
  const doughnutData = {
    labels: ["Saved", "Remaining"],
    datasets: [
      {
        data: [clampedScore, 100 - clampedScore],
        backgroundColor: COLORS,
        borderWidth: 0,
      },
    ],
  };

  // Chart.js options
  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    rotation: -90,
    circumference: 180,
    cutout: "70%",
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        enabled: false,
      },
    },
  };

  return (
    <Card className="border-border shadow-sm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl">Financial Health</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="flex flex-col items-center">
          <div className="relative">
            <div className={`inline-block px-4 py-1.5 rounded-full mb-6 ${status.bg}`}>
              <span className={`text-sm ${status.color}`}>{status.text}</span>
            </div>
          </div>

          <div className="relative w-52 h-52">
            <div className="h-full w-full">
              <Doughnut data={doughnutData} options={doughnutOptions} />
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/4 text-center">
              <p className="text-4xl tracking-tight">{clampedScore.toFixed(0)}%</p>
              <p className="text-xs text-muted-foreground mt-1">Savings rate</p>
              <p className="text-xs text-muted-foreground">(Last 30 days)</p>
            </div>
          </div>

          <div className="mt-8 text-center w-full px-4">
            <p className="text-3xl text-foreground tracking-tight">₹{amount.toLocaleString('en-IN')}</p>
            {changePercentage !== 0 && (
              <p className={`text-sm px-3 py-1 rounded-full mt-3 inline-block ${
                changePercentage >= 0 
                  ? "bg-green-50 dark:bg-green-950/30 text-green-600 dark:text-green-400"
                  : "bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400"
              }`}>
                {changePercentage >= 0 ? '+' : ''}{changePercentage.toFixed(1)}% from previous period
              </p>
            )}
            {changePercentage === 0 && (
              <p className="text-sm px-3 py-1 rounded-full mt-3 inline-block bg-muted/50 text-muted-foreground">
                No change
              </p>
            )}
            <p className="text-xs text-muted-foreground mt-4 max-w-[240px] mx-auto leading-relaxed">
              Last 30 days balance vs previous 30 days
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
