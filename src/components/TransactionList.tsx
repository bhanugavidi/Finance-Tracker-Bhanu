import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import {
  Trash2,
  ShoppingBag,
  Car,
  Coffee,
  Film,
  Zap,
  Heart,
  GraduationCap,
  Briefcase,
  DollarSign,
  TrendingUp,
  Calendar,
  Filter,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Transaction {
  id: string;
  type: "income" | "expense";
  amount: number;
  category: string;
  description: string;
  date: string;
}

interface TransactionListProps {
  transactions: Transaction[];
  onDeleteTransaction: (id: string) => void;
}

const categoryIcons: { [key: string]: any } = {
  "Food & Dining": Coffee,
  Transportation: Car,
  Shopping: ShoppingBag,
  Entertainment: Film,
  "Bills & Utilities": Zap,
  Healthcare: Heart,
  Education: GraduationCap,
  Travel: TrendingUp,
  Salary: Briefcase,
  Freelance: DollarSign,
  Investment: TrendingUp,
  Business: Briefcase,
  Gift: Heart,
};

export function TransactionList({
  transactions,
  onDeleteTransaction,
}: TransactionListProps) {
  const [filterType, setFilterType] = useState<string>("all");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", { 
      month: "short", 
      day: "numeric",
      year: "numeric"
    });
  };

  // Get all unique categories
  const allCategories = Array.from(
    new Set(transactions.map((t) => t.category))
  );

  // Filter and sort transactions
  const filteredTransactions = transactions
    .filter((transaction) => {
      if (filterType !== "all" && transaction.type !== filterType) return false;
      if (filterCategory !== "all" && transaction.category !== filterCategory)
        return false;
      if (
        searchTerm &&
        !transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !transaction.category.toLowerCase().includes(searchTerm.toLowerCase())
      )
        return false;
      if (startDate && transaction.date < startDate) return false;
      if (endDate && transaction.date > endDate) return false;
      return true;
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <Card className="border-border shadow-sm">
      <CardHeader>
        <div className="flex items-center justify-between flex-wrap gap-4">
          <CardTitle className="text-xl">Transaction History</CardTitle>
          <Badge variant="outline" className="rounded-full">
            {filteredTransactions.length} transactions
          </Badge>
        </div>

        {/* Filters */}
        <div className="space-y-3 mt-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <Input
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="rounded-xl bg-muted/20"
            />
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="rounded-xl bg-muted/20">
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="income">Income</SelectItem>
                <SelectItem value="expense">Expense</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="rounded-xl bg-muted/20">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {allCategories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="rounded-xl bg-muted/20"
              placeholder="Start date"
            />
            <Input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="rounded-xl bg-muted/20"
              placeholder="End date"
            />
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-6">
        <ScrollArea className="h-[600px] pr-4">
          <div className="space-y-3">
            <AnimatePresence>
              {filteredTransactions.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-12"
                >
                  <Filter className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
                  <p className="text-muted-foreground">
                    No transactions found. Try adjusting your filters.
                  </p>
                </motion.div>
              ) : (
                filteredTransactions.map((transaction) => {
                  const IconComponent =
                    categoryIcons[transaction.category] || DollarSign;
                  return (
                    <motion.div
                      key={transaction.id}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="flex items-center justify-between p-4 rounded-xl bg-muted/20 hover:bg-muted/30 transition-all border border-transparent hover:border-border group"
                    >
                      <div className="flex items-center gap-4 flex-1">
                        <div
                          className={`p-3 rounded-xl ${
                            transaction.type === "income"
                              ? "bg-primary/10 text-primary"
                              : "bg-orange-500/10 text-orange-500"
                          }`}
                        >
                          <IconComponent className="h-5 w-5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="text-foreground">{transaction.category}</p>
                            <Badge
                              variant="outline"
                              className={`text-xs rounded-full ${
                                transaction.type === "income"
                                  ? "bg-primary/5 text-primary border-primary/20"
                                  : "bg-orange-500/5 text-orange-500 border-orange-500/20"
                              }`}
                            >
                              {transaction.type}
                            </Badge>
                          </div>
                          {transaction.description && (
                            <p className="text-sm text-muted-foreground truncate">
                              {transaction.description}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p
                            className={`text-lg tracking-tight ${
                              transaction.type === "income"
                                ? "text-primary"
                                : "text-orange-500"
                            }`}
                          >
                            {transaction.type === "income" ? "+" : "-"}₹
                            {transaction.amount.toLocaleString('en-IN')}
                          </p>
                          <p className="text-xs text-muted-foreground flex items-center gap-1 justify-end">
                            <Calendar className="h-3 w-3" />
                            {formatDate(transaction.date)}
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => onDeleteTransaction(transaction.id)}
                          className="rounded-xl opacity-0 group-hover:opacity-100 hover:bg-destructive/10 hover:text-destructive transition-all"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </motion.div>
                  );
                })
              )}
            </AnimatePresence>
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
