import { useState, useEffect } from "react";
import { DashboardHeader } from "./components/DashboardHeader";
import { DashboardSidebar } from "./components/DashboardSidebar";
import { GreetingSection } from "./components/GreetingSection";
import { SummaryCards } from "./components/SummaryCards";
import { TransactionForm } from "./components/TransactionForm";
import { TransactionList } from "./components/TransactionList";
import { ChartsInsights } from "./components/ChartsInsights";
import { BudgetGoals } from "./components/BudgetGoals";
import { BudgetGoalsSummary } from "./components/BudgetGoalsSummary";
import { FinancialHealthWidget } from "./components/FinancialHealthWidget";
import { RecentActivity } from "./components/RecentActivity";
import { Button } from "./components/ui/button";
import { Download, Upload } from "lucide-react";
import { toast } from "sonner@2.0.3";
import { Toaster } from "./components/ui/sonner";

interface Transaction {
  id: string;
  type: "income" | "expense";
  amount: number;
  category: string;
  description: string;
  date: string;
}

interface BudgetGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
}

interface AppData {
  transactions: Transaction[];
  goals: BudgetGoal[];
  isDarkMode: boolean;
}

// Initial sample data with comprehensive test data
const initialTransactions: Transaction[] = [
  // === LAST 30 DAYS (October 2025) ===
  // Income: ₹55,000 | Expenses: ₹28,500 | Balance: ₹26,500
  
  // Week 1 - October 1-7
  {
    id: "1",
    type: "income",
    amount: 50000,
    category: "Salary",
    description: "Monthly salary - October",
    date: "2025-10-01",
  },
  {
    id: "2",
    type: "expense",
    amount: 3500,
    category: "Food & Dining",
    description: "Groceries for the week",
    date: "2025-10-02",
  },
  {
    id: "3",
    type: "expense",
    amount: 1200,
    category: "Transportation",
    description: "Fuel for car",
    date: "2025-10-03",
  },
  {
    id: "4",
    type: "expense",
    amount: 850,
    category: "Entertainment",
    description: "Movie and dinner",
    date: "2025-10-05",
  },
  {
    id: "5",
    type: "income",
    amount: 5000,
    category: "Freelance",
    description: "Website design project",
    date: "2025-10-06",
  },
  
  // Week 2 - October 8-14
  {
    id: "6",
    type: "expense",
    amount: 12000,
    category: "Bills & Utilities",
    description: "Rent payment",
    date: "2025-10-08",
  },
  {
    id: "7",
    type: "expense",
    amount: 2500,
    category: "Bills & Utilities",
    description: "Electricity + Water bills",
    date: "2025-10-09",
  },
  {
    id: "8",
    type: "expense",
    amount: 4500,
    category: "Shopping",
    description: "New clothes for office",
    date: "2025-10-10",
  },
  {
    id: "9",
    type: "expense",
    amount: 650,
    category: "Food & Dining",
    description: "Restaurant with friends",
    date: "2025-10-11",
  },
  
  // Week 3 - October 15-21
  {
    id: "10",
    type: "expense",
    amount: 1800,
    category: "Healthcare",
    description: "Medical checkup",
    date: "2025-10-15",
  },
  {
    id: "11",
    type: "expense",
    amount: 750,
    category: "Transportation",
    description: "Cab rides",
    date: "2025-10-17",
  },
  {
    id: "12",
    type: "expense",
    amount: 450,
    category: "Entertainment",
    description: "Concert tickets",
    date: "2025-10-18",
  },
  {
    id: "13",
    type: "expense",
    amount: 300,
    category: "Food & Dining",
    description: "Coffee and snacks",
    date: "2025-10-20",
  },
  
  // === PREVIOUS 30 DAYS (September 2025) ===
  // Income: ₹48,000 | Expenses: ₹32,000 | Balance: ₹16,000
  
  // Week 1 - September 1-7
  {
    id: "14",
    type: "income",
    amount: 45000,
    category: "Salary",
    description: "Monthly salary - September",
    date: "2025-09-01",
  },
  {
    id: "15",
    type: "expense",
    amount: 4000,
    category: "Food & Dining",
    description: "Groceries",
    date: "2025-09-02",
  },
  {
    id: "16",
    type: "expense",
    amount: 1500,
    category: "Transportation",
    description: "Fuel",
    date: "2025-09-03",
  },
  {
    id: "17",
    type: "income",
    amount: 3000,
    category: "Freelance",
    description: "Logo design",
    date: "2025-09-05",
  },
  {
    id: "18",
    type: "expense",
    amount: 1200,
    category: "Entertainment",
    description: "Weekend outing",
    date: "2025-09-07",
  },
  
  // Week 2 - September 8-14
  {
    id: "19",
    type: "expense",
    amount: 12000,
    category: "Bills & Utilities",
    description: "Rent payment",
    date: "2025-09-08",
  },
  {
    id: "20",
    type: "expense",
    amount: 2800,
    category: "Bills & Utilities",
    description: "Electricity + Water bills",
    date: "2025-09-09",
  },
  {
    id: "21",
    type: "expense",
    amount: 6000,
    category: "Shopping",
    description: "Electronics purchase",
    date: "2025-09-12",
  },
  {
    id: "22",
    type: "expense",
    amount: 800,
    category: "Food & Dining",
    description: "Dining out",
    date: "2025-09-14",
  },
  
  // Week 3 - September 15-21
  {
    id: "23",
    type: "expense",
    amount: 2500,
    category: "Healthcare",
    description: "Dental treatment",
    date: "2025-09-16",
  },
  {
    id: "24",
    type: "expense",
    amount: 900,
    category: "Transportation",
    description: "Auto rides",
    date: "2025-09-18",
  },
  {
    id: "25",
    type: "expense",
    amount: 300,
    category: "Entertainment",
    description: "Movie tickets",
    date: "2025-09-20",
  },
];

const initialGoals: BudgetGoal[] = [
  {
    id: "1",
    name: "Emergency Fund",
    targetAmount: 10000,
    currentAmount: 6500,
  },
  {
    id: "2",
    name: "Vacation to Europe",
    targetAmount: 5000,
    currentAmount: 2000,
  },
  {
    id: "3",
    name: "New Laptop",
    targetAmount: 2000,
    currentAmount: 1500,
  },
];

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const [goals, setGoals] = useState<BudgetGoal[]>(initialGoals);

  // Load data from localStorage on mount
  useEffect(() => {
    const DATA_VERSION = "v3"; // Increment when initial data changes
    const savedVersion = localStorage.getItem("budgetFlowDataVersion");
    
    // If version doesn't match, clear old data and use new initial data
    if (savedVersion !== DATA_VERSION) {
      localStorage.removeItem("budgetFlowData");
      localStorage.setItem("budgetFlowDataVersion", DATA_VERSION);
      // Use initial data (already set in useState)
      return;
    }
    
    const savedData = localStorage.getItem("budgetFlowData");
    if (savedData) {
      try {
        const data: AppData = JSON.parse(savedData);
        setTransactions(data.transactions || initialTransactions);
        setGoals(data.goals || initialGoals);
        setIsDarkMode(data.isDarkMode || false);
      } catch (error) {
        console.error("Error loading saved data:", error);
      }
    }
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    const dataToSave: AppData = {
      transactions,
      goals,
      isDarkMode,
    };
    localStorage.setItem("budgetFlowData", JSON.stringify(dataToSave));
  }, [transactions, goals, isDarkMode]);

  // Apply dark mode
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  const handleAddTransaction = (transaction: Omit<Transaction, "id">) => {
    const newTransaction = {
      ...transaction,
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    };
    setTransactions([newTransaction, ...transactions]);
    toast.success("Transaction added successfully!");
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions(transactions.filter((t) => t.id !== id));
    toast.success("Transaction deleted!");
  };

  const handleAddGoal = (goal: Omit<BudgetGoal, "id">) => {
    const newGoal = {
      ...goal,
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    };
    setGoals([...goals, newGoal]);
    toast.success("Goal added successfully!");
  };

  const handleDeleteGoal = (id: string) => {
    setGoals(goals.filter((g) => g.id !== id));
    toast.success("Goal deleted!");
  };

  const handleUpdateGoal = (id: string, currentAmount: number) => {
    setGoals(goals.map((g) => (g.id === id ? { ...g, currentAmount } : g)));
    toast.success("Goal updated!");
  };

  const handleExportData = () => {
    const dataToExport = {
      transactions,
      goals,
      exportDate: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(dataToExport, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `budgetflow-export-${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Data exported successfully!");
  };

  const handleImportData = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json";
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          try {
            const data = JSON.parse(event.target?.result as string);
            if (data.transactions) setTransactions(data.transactions);
            if (data.goals) setGoals(data.goals);
            toast.success("Data imported successfully!");
          } catch (error) {
            toast.error("Error importing data. Invalid format.");
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  // Calculate summary stats
  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);
  const currentBalance = totalIncome - totalExpenses;
  const savingsPercentage = totalIncome > 0 ? ((currentBalance / totalIncome) * 100) : 0;

  // Calculate last 30 days stats
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  
  const last30DaysTransactions = transactions.filter((t) => {
    const transactionDate = new Date(t.date);
    return transactionDate >= thirtyDaysAgo;
  });

  const last30DaysIncome = last30DaysTransactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
  const last30DaysExpenses = last30DaysTransactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);
  const last30DaysBalance = last30DaysIncome - last30DaysExpenses;

  // Calculate previous 30 days stats (days 31-60)
  const sixtyDaysAgo = new Date();
  sixtyDaysAgo.setDate(sixtyDaysAgo.getDate() - 60);
  
  const previous30DaysTransactions = transactions.filter((t) => {
    const transactionDate = new Date(t.date);
    return transactionDate >= sixtyDaysAgo && transactionDate < thirtyDaysAgo;
  });

  const previous30DaysIncome = previous30DaysTransactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
  const previous30DaysExpenses = previous30DaysTransactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);
  const previous30DaysBalance = previous30DaysIncome - previous30DaysExpenses;

  // Calculate percentage changes
  const incomeChange = previous30DaysIncome > 0 
    ? ((last30DaysIncome - previous30DaysIncome) / previous30DaysIncome) * 100 
    : last30DaysIncome > 0 ? 100 : 0; // If no previous data but has current data, show 100% increase
  const expensesChange = previous30DaysExpenses > 0 
    ? ((last30DaysExpenses - previous30DaysExpenses) / previous30DaysExpenses) * 100 
    : last30DaysExpenses > 0 ? 100 : 0; // If no previous data but has current data, show 100% increase
  const balanceChange = previous30DaysBalance !== 0
    ? ((last30DaysBalance - previous30DaysBalance) / Math.abs(previous30DaysBalance)) * 100 
    : last30DaysBalance !== 0 ? 100 : 0; // If no previous data but has current data, show 100% increase

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      <Toaster />
      <DashboardHeader
        isDarkMode={isDarkMode}
        onToggleTheme={() => setIsDarkMode(!isDarkMode)}
        onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        isMobileMenuOpen={isMobileMenuOpen}
      />

      <DashboardSidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      <main className="lg:pl-64 pt-16 transition-all duration-300">
        <div className="p-4 md:p-6 lg:p-8 max-w-[1600px] mx-auto space-y-8">
          {/* Dashboard Home */}
          {activeSection === "home" && (
            <>
              {/* Greeting Section */}
              <GreetingSection />

              {/* Summary Cards */}
              <SummaryCards
                totalIncome={last30DaysIncome}
                totalExpenses={last30DaysExpenses}
                currentBalance={last30DaysBalance}
                allTimeIncome={totalIncome}
                allTimeExpenses={totalExpenses}
                allTimeBalance={currentBalance}
                incomeChange={incomeChange}
                expensesChange={expensesChange}
                balanceChange={balanceChange}
              />

              {/* Main Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - 2/3 width */}
                <div className="lg:col-span-2 space-y-6">
                  <ChartsInsights transactions={transactions} />
                  <BudgetGoalsSummary 
                    goals={goals}
                    onNavigateToGoals={() => setActiveSection("budget")}
                  />
                </div>

                {/* Right Column - 1/3 width */}
                <div className="lg:col-span-1 flex flex-col gap-6">
                  <FinancialHealthWidget
                    healthScore={last30DaysIncome > 0 ? ((last30DaysBalance / last30DaysIncome) * 100) : 0}
                    amount={last30DaysBalance}
                    changePercentage={balanceChange}
                  />
                  <div className="flex-1">
                    <RecentActivity transactions={transactions} />
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Transactions Section */}
          {activeSection === "transactions" && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1 space-y-6">
                  <TransactionForm onAddTransaction={handleAddTransaction} />
                  <div className="hidden lg:block">
                    <BudgetGoalsSummary 
                      goals={goals}
                      onNavigateToGoals={() => setActiveSection("budget")}
                    />
                  </div>
                </div>
                <div className="lg:col-span-2">
                  <TransactionList
                    transactions={transactions}
                    onDeleteTransaction={handleDeleteTransaction}
                  />
                </div>
              </div>
              {/* Mobile Budget Goals Summary */}
              <div className="lg:hidden">
                <BudgetGoalsSummary 
                  goals={goals}
                  onNavigateToGoals={() => setActiveSection("budget")}
                />
              </div>
            </>
          )}

          {/* Charts & Insights Section */}
          {activeSection === "insights" && (
            <>
              <div className="mb-6">
                <h2 className="text-2xl tracking-tight">Charts & Insights</h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Visualize your spending patterns and financial trends
                </p>
              </div>
              <ChartsInsights transactions={transactions} />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                <TransactionList
                  transactions={transactions}
                  onDeleteTransaction={handleDeleteTransaction}
                />
                <div className="space-y-6">
                  <FinancialHealthWidget
                    healthScore={last30DaysIncome > 0 ? ((last30DaysBalance / last30DaysIncome) * 100) : 0}
                    amount={last30DaysBalance}
                    changePercentage={balanceChange}
                  />
                  <BudgetGoalsSummary 
                    goals={goals}
                    onNavigateToGoals={() => setActiveSection("budget")}
                  />
                </div>
              </div>
            </>
          )}

          {/* Budget Goals Section */}
          {activeSection === "budget" && (
            <>
              <div className="mb-6">
                <h2 className="text-2xl tracking-tight">Budget Goals</h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Track your savings goals and progress
                </p>
              </div>
              <BudgetGoals
                goals={goals}
                onAddGoal={handleAddGoal}
                onDeleteGoal={handleDeleteGoal}
                onUpdateGoal={handleUpdateGoal}
              />
            </>
          )}

          {/* Settings Section */}
          {activeSection === "settings" && (
            <>
              <div className="mb-6">
                <h2 className="text-2xl tracking-tight">Settings</h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Manage your data and preferences
                </p>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Button
                      onClick={handleExportData}
                      className="rounded-xl h-32 flex flex-col gap-3 bg-primary hover:bg-primary/90 text-primary-foreground"
                      size="lg"
                    >
                      <Download className="h-8 w-8" />
                      <div>
                        <p>Export Data</p>
                        <p className="text-xs opacity-80">Download as JSON</p>
                      </div>
                    </Button>
                    <Button
                      onClick={handleImportData}
                      variant="outline"
                      className="rounded-xl h-32 flex flex-col gap-3"
                      size="lg"
                    >
                      <Upload className="h-8 w-8" />
                      <div>
                        <p>Import Data</p>
                        <p className="text-xs opacity-80">Upload JSON file</p>
                      </div>
                    </Button>
                  </div>

                  {/* Data Summary */}
                  <div className="p-6 rounded-xl bg-muted/20 border border-border">
                    <h3 className="mb-4">Data Summary</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Total Transactions</p>
                        <p className="text-2xl tracking-tight">{transactions.length}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Active Goals</p>
                        <p className="text-2xl tracking-tight">{goals.length}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Total Income</p>
                        <p className="text-2xl tracking-tight">₹{totalIncome.toLocaleString('en-IN')}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Total Expenses</p>
                        <p className="text-2xl tracking-tight">₹{totalExpenses.toLocaleString('en-IN')}</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-1">
                  <BudgetGoalsSummary 
                    goals={goals}
                    onNavigateToGoals={() => setActiveSection("budget")}
                  />
                </div>
              </div>
            </>
          )}

          {/* Footer */}
          <footer className="mt-16 pt-8 border-t border-border">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-muted-foreground">
                © 2025 BudgetFlow - Personal Finance Tracker. All rights reserved.
              </p>
              <div className="flex gap-3">
                <Button
                  variant="ghost"
                  size="sm"
                  className="rounded-xl"
                  onClick={() => toast.info("Contact: support@budgetflow.com")}
                >
                  Contact
                </Button>
              </div>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}
