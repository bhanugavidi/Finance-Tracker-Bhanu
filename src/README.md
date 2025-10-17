# 💰 BudgetFlow - Personal Finance Tracker (Indian Edition)

A modern, responsive Personal Finance Tracker web application built with React, TypeScript, and Tailwind CSS. Track your income, expenses in Indian Rupees (₹), and visualize your spending patterns with clean data visualization and smooth UX.

![BudgetFlow](https://img.shields.io/badge/Version-1.0.0-brightgreen) ![React](https://img.shields.io/badge/React-18.x-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-4.x-blue)

## ✨ Features

### 📊 Dashboard
- **Summary Cards**: Quick overview of Total Income, Total Expenses, and Current Balance
- **Visual Analytics**: Monthly income vs expenses bar charts and category-wise spending pie charts
- **Weekly Insights**: AI-powered financial insights and spending patterns
- **Financial Health Widget**: Circular progress indicator showing savings percentage

### 💸 Transaction Management
- **Add Transactions**: Easy-to-use form with income/expense toggle
- **Smart Categorization**: Predefined categories for both income and expenses
- **Advanced Filtering**: Filter by type, category, date range, and search term
- **Transaction History**: Scrollable list with smooth animations
- **Delete Functionality**: Remove transactions with a single click

### 🎯 Budget Goals
- **Goal Tracking**: Set and monitor multiple financial goals
- **Visual Progress**: Animated progress bars showing completion percentage
- **Goal Management**: Add, edit, and delete goals as needed
- **Target Amounts**: Track remaining balance and completion status

### 📈 Charts & Insights
- **Monthly Overview**: Bar chart comparing income vs expenses over time
- **Category Breakdown**: Pie chart showing spending distribution
- **Smart Insights**: 
  - Savings rate percentage
  - Top spending category
  - Weekly expense summary

### 🌓 Theme Support
- **Light Mode**: Soft beige cards with olive green accents
- **Dark Mode**: Dark background (#121212) with emerald green highlights
- **Smooth Transitions**: Seamless theme switching with animations

### 💾 Data Persistence
- **LocalStorage**: All data automatically saved to browser
- **Export/Import**: Download and upload data as JSON
- **Data Summary**: View statistics about your transactions and goals

### 📱 Responsive Design
- **Mobile-First**: Optimized for all screen sizes
- **Collapsible Sidebar**: Burger menu for mobile devices
- **Adaptive Layout**: Grid and flexbox-based responsive layouts
- **Touch-Friendly**: Large tap targets and smooth interactions

## 🎨 Design Style Guide

### Typography
- **Font**: Inter (clean and readable)
- **Headings**: Tracking-tight for modern look
- **Labels**: Uppercase with letter spacing

### Currency
- **Indian Rupees (₹)**: All amounts displayed in INR with Indian number formatting

### Colors

#### Light Mode
- Background: `#f5f3f0` (soft beige)
- Cards: `#ffffff` (white)
- Primary: `#4a5d3e` (olive green)
- Secondary: `#e8e4df` (soft gray)

#### Dark Mode
- Background: `#1a1a1a` (dark)
- Cards: `#252525` (dark gray)
- Primary: `#5fb381` (emerald green)
- Accent: `#d4a574` (warm beige)

### Design Elements
- **Border Radius**: 16px+ (rounded corners)
- **Spacing**: 8px grid system
- **Shadows**: Subtle elevation for cards
- **Hover Effects**: Smooth transitions on interactive elements

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/budgetflow.git
cd budgetflow
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 📁 Project Structure

```
budgetflow/
├── components/
│   ├── BudgetGoals.tsx          # Budget goal tracking
│   ├── ChartsInsights.tsx       # Charts and analytics
│   ├── DashboardHeader.tsx      # App header with theme toggle
│   ├── DashboardSidebar.tsx     # Navigation sidebar
│   ├── FinancialHealthWidget.tsx # Savings health indicator
│   ├── SummaryCards.tsx         # Income/Expense summary cards
│   ├── TransactionForm.tsx      # Add transaction form
│   ├── TransactionList.tsx      # Transaction history with filters
│   └── ui/                      # Reusable UI components
├── styles/
│   └── globals.css              # Global styles and themes
├── App.tsx                      # Main application component
└── README.md                    # This file
```

## 🎯 Usage

### Adding a Transaction
1. Navigate to **Transactions** section
2. Toggle between Income/Expense
3. Enter amount in Rupees (₹), select category, add description (optional)
4. Choose date and click "Add Transaction"

### Setting Budget Goals
1. Go to **Budget Goals** section
2. Click "Add Goal"
3. Enter goal name, target amount, and current amount
4. Track progress with visual indicators

### Viewing Analytics
1. Visit **Charts & Insights** section
2. View monthly trends and category breakdowns
3. Check weekly insights for spending patterns

### Exporting Data
1. Navigate to **Settings**
2. Click "Export Data" to download JSON
3. Use "Import Data" to restore from backup

## 🛠️ Technologies Used

- **React 18**: UI framework
- **TypeScript**: Type-safe development
- **Tailwind CSS 4**: Utility-first styling
- **Recharts**: Chart visualization
- **Motion (Framer Motion)**: Smooth animations
- **Lucide React**: Beautiful icons
- **Sonner**: Toast notifications
- **LocalStorage API**: Data persistence

## 📊 Data Format

### Transaction Object
```typescript
{
  id: string;
  type: "income" | "expense";
  amount: number;
  category: string;
  description: string;
  date: string; // ISO format
}
```

### Budget Goal Object
```typescript
{
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
}
```

## 🔐 Privacy & Security

- **Local-First**: All data stored in your browser
- **No Server**: No data sent to external servers
- **Export Control**: You control your data exports
- **Privacy-Focused**: No tracking or analytics

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- Email: support@budgetflow.com

## 🙏 Acknowledgments

- Design inspired by Notion, Framer, and Linear
- Icons from Lucide React
- Charts powered by Recharts
- UI components built with Radix UI primitives

## 📧 Contact & Support

For questions, suggestions, or support:
- Email: support@budgetflow.com
- GitHub Issues: [Create an issue](https://github.com/yourusername/budgetflow/issues)

---

Made with ❤️ by the BudgetFlow Team
