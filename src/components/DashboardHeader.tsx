import { Sun, Moon, Menu } from "lucide-react";
import { Button } from "./ui/button";

interface DashboardHeaderProps {
  isDarkMode: boolean;
  onToggleTheme: () => void;
  onMenuToggle: () => void;
  isMobileMenuOpen: boolean;
}

export function DashboardHeader({
  isDarkMode,
  onToggleTheme,
  onMenuToggle,
  isMobileMenuOpen,
}: DashboardHeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-md border-b border-border shadow-sm">
      <div className="flex h-16 items-center justify-between px-4 md:px-6 lg:px-8">
        <div className="flex items-center gap-4 flex-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={onMenuToggle}
            className="lg:hidden rounded-xl hover:bg-muted/50"
          >
            <Menu className="h-5 w-5" />
          </Button>

          {/* Logo for mobile */}
          <div className="lg:hidden flex items-center gap-2">
            <div className="h-7 w-7 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground text-sm font-semibold">₹</span>
            </div>
            <span className="text-foreground font-semibold">BudgetFlow</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleTheme}
            className="rounded-xl hover:bg-muted/50"
          >
            {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
        </div>
      </div>
    </header>
  );
}
