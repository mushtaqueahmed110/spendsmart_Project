import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { BarChart3, Plus, TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { useTransactions } from '../context/TransactionContext';
import { useTheme } from '../context/ThemeContext';
import {
  formatCurrency,
  getExpenseByCategory,
  getIncomeVsExpenseData,
  getMonthlySummary,
} from '../utils/calculations';
import SummaryCard from '../components/SummaryCard';

const CATEGORY_COLORS_LIGHT = [
  '#4f46e5',
  '#0284c7',
  '#0d9488',
  '#d97706',
  '#dc2626',
  '#7c3aed',
  '#059669',
  '#64748b',
];

const CATEGORY_COLORS_DARK = [
  '#818cf8',
  '#38bdf8',
  '#2dd4bf',
  '#fbbf24',
  '#f87171',
  '#a78bfa',
  '#34d399',
  '#94a3b8',
];

export default function Reports() {
  const { transactions, totals, currency, isLoading } = useTransactions();
  const { isDark } = useTheme();

  const incomeVsExpenseData = useMemo(
    () => getIncomeVsExpenseData(transactions),
    [transactions]
  );

  const expenseCategoryData = useMemo(
    () => getExpenseByCategory(transactions),
    [transactions]
  );

  const monthlyData = useMemo(
    () => getMonthlySummary(transactions),
    [transactions]
  );

  const categoryPalette = isDark ? CATEGORY_COLORS_DARK : CATEGORY_COLORS_LIGHT;
  const gridStroke = isDark ? '#1e293b' : '#e2e8f0';
  const tickColor = isDark ? '#94a3b8' : '#64748b';
  const axisStroke = isDark ? '#334155' : '#cbd5e1';

  const tooltipStyle = {
    backgroundColor: isDark ? '#0f172a' : '#ffffff',
    borderColor: isDark ? '#334155' : '#e2e8f0',
    color: isDark ? '#f1f5f9' : '#0f172a',
    borderRadius: '0.5rem',
    fontSize: '0.8125rem',
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-10 w-56 rounded-lg bg-slate-200 dark:bg-slate-800 animate-pulse" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-28 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 animate-pulse"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Financial Reports
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Visual breakdown of your income, expense categories, and monthly trends
          </p>
        </div>

        <Link
          to="/add-transaction"
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Add Transaction</span>
        </Link>
      </div>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SummaryCard
          title="Total Income"
          value={formatCurrency(totals.totalIncome, currency)}
          subtitle="Cumulative earnings"
          icon={TrendingUp}
          tone="income"
        />
        <SummaryCard
          title="Total Expenses"
          value={formatCurrency(totals.totalExpenses, currency)}
          subtitle="Cumulative spending"
          icon={TrendingDown}
          tone="expense"
        />
        <SummaryCard
          title="Current Balance"
          value={formatCurrency(totals.totalBalance, currency)}
          subtitle="Net available position"
          icon={Wallet}
          tone={
            totals.totalBalance > 0
              ? 'income'
              : totals.totalBalance < 0
                ? 'expense'
                : 'neutral'
          }
        />
      </section>

      {transactions.length === 0 ? (
        <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 py-14 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
            <BarChart3 className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-base font-semibold text-slate-900 dark:text-slate-100">
            No report data available yet
          </h2>
          <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            Add income or expense transactions to generate live charts, category distributions, and monthly spending reports.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/add-transaction"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add Transaction
            </Link>
            <Link
              to="/dashboard"
              className="inline-flex min-h-[40px] items-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
            >
              Back to Dashboard
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <section className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 lg:col-span-5">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Income vs Expenses
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 mb-4">
              Total inflow compared to total outflow
            </p>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={incomeVsExpenseData}
                  margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke={gridStroke}
                    vertical={false}
                  />
                  <XAxis
                    dataKey="name"
                    tick={{ fill: tickColor, fontSize: 12 }}
                    axisLine={{ stroke: axisStroke }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: tickColor, fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                    width={64}
                  />
                  <Tooltip
                    formatter={(value) => formatCurrency(value, currency)}
                    contentStyle={tooltipStyle}
                    itemStyle={{ color: isDark ? '#f1f5f9' : '#0f172a' }}
                    cursor={{ fill: isDark ? 'rgba(148,163,184,0.08)' : 'rgba(15,23,42,0.04)' }}
                  />
                  <Bar dataKey="amount" radius={[6, 6, 0, 0]} maxBarSize={76}>
                    {incomeVsExpenseData.map((entry) => (
                      <Cell
                        key={entry.name}
                        fill={
                          entry.name === 'Income'
                            ? isDark
                              ? '#34d399'
                              : '#16a34a'
                            : isDark
                              ? '#f87171'
                              : '#dc2626'
                        }
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 lg:col-span-7">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Expense Category Breakdown
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 mb-4">
              Distribution of spending across categories
            </p>

            {expenseCategoryData.length === 0 ? (
              <div className="flex h-72 items-center justify-center rounded-lg border border-dashed border-slate-200 dark:border-slate-700 text-sm text-slate-500 dark:text-slate-400 px-4 text-center">
                No expense entries recorded yet. Add an expense to view category breakdown.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 items-center">
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={expenseCategoryData}
                        dataKey="amount"
                        nameKey="category"
                        cx="50%"
                        cy="50%"
                        innerRadius={52}
                        outerRadius={86}
                        paddingAngle={2}
                      >
                        {expenseCategoryData.map((entry, idx) => (
                          <Cell
                            key={entry.category}
                            fill={categoryPalette[idx % categoryPalette.length]}
                          />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(value) => formatCurrency(value, currency)}
                        contentStyle={tooltipStyle}
                        itemStyle={{ color: isDark ? '#f1f5f9' : '#0f172a' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {expenseCategoryData.map((item, idx) => {
                    const share =
                      totals.totalExpenses > 0
                        ? ((item.amount / totals.totalExpenses) * 100).toFixed(1)
                        : '0.0';
                    return (
                      <div
                        key={item.category}
                        className="flex items-center justify-between gap-3 py-2.5 text-sm"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className="h-3 w-3 shrink-0 rounded-sm"
                            style={{
                              backgroundColor:
                                categoryPalette[idx % categoryPalette.length],
                            }}
                            aria-hidden="true"
                          />
                          <span className="font-medium text-slate-700 dark:text-slate-300 truncate">
                            {item.category}
                          </span>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="font-mono-tabular font-semibold text-slate-900 dark:text-slate-100">
                            {formatCurrency(item.amount, currency)}
                          </span>
                          <span className="ml-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                            {share}%
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </section>

          <section className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 lg:col-span-12">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Monthly Spending &amp; Income
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 mb-4">
              Month-by-month comparison derived from transaction dates
            </p>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={monthlyData}
                  margin={{ top: 10, right: 16, left: 0, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke={gridStroke}
                    vertical={false}
                  />
                  <XAxis
                    dataKey="month"
                    tick={{ fill: tickColor, fontSize: 12 }}
                    axisLine={{ stroke: axisStroke }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: tickColor, fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                    width={68}
                  />
                  <Tooltip
                    formatter={(value) => formatCurrency(value, currency)}
                    contentStyle={tooltipStyle}
                    itemStyle={{ color: isDark ? '#f1f5f9' : '#0f172a' }}
                    cursor={{ fill: isDark ? 'rgba(148,163,184,0.08)' : 'rgba(15,23,42,0.04)' }}
                  />
                  <Legend wrapperStyle={{ fontSize: '0.8125rem', color: tickColor }} />
                  <Bar
                    dataKey="income"
                    name="Income"
                    fill={isDark ? '#34d399' : '#16a34a'}
                    radius={[5, 5, 0, 0]}
                    maxBarSize={44}
                  />
                  <Bar
                    dataKey="expenses"
                    name="Expenses"
                    fill={isDark ? '#f87171' : '#dc2626'}
                    radius={[5, 5, 0, 0]}
                    maxBarSize={44}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
