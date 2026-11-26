export function calculateTotals(transactions) {
  if (!Array.isArray(transactions) || transactions.length === 0) {
    return {
      totalIncome: 0,
      totalExpenses: 0,
      totalBalance: 0,
      totalTransactions: 0,
    };
  }

  let totalIncome = 0;
  let totalExpenses = 0;

  for (const tx of transactions) {
    const amount = Number(tx.amount) || 0;
    if (tx.type === 'income') {
      totalIncome += amount;
    } else if (tx.type === 'expense') {
      totalExpenses += amount;
    }
  }

  return {
    totalIncome,
    totalExpenses,
    totalBalance: totalIncome - totalExpenses,
    totalTransactions: transactions.length,
  };
}

export function formatCurrency(amount, currencyCode = 'PKR') {
  const numeric = Number(amount) || 0;
  const formattedNumber = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: numeric % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(Math.abs(numeric));

  const prefixMap = {
    PKR: 'PKR ',
    USD: '$',
    EUR: '€',
    GBP: '£',
  };
  const prefix = prefixMap[currencyCode] || `${currencyCode} `;
  return numeric < 0 ? `-${prefix}${formattedNumber}` : `${prefix}${formattedNumber}`;
}

export function formatDisplayDate(dateStr) {
  if (!dateStr) return '—';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  const dateObj = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  if (Number.isNaN(dateObj.getTime())) return dateStr;
  return dateObj.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function getExpenseByCategory(transactions) {
  const map = new Map();
  for (const tx of transactions) {
    if (tx.type !== 'expense') continue;
    const prev = map.get(tx.category) || 0;
    map.set(tx.category, prev + (Number(tx.amount) || 0));
  }

  return Array.from(map.entries())
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount);
}

export function getIncomeVsExpenseData(transactions) {
  const { totalIncome, totalExpenses } = calculateTotals(transactions);
  return [
    { name: 'Income', amount: totalIncome },
    { name: 'Expenses', amount: totalExpenses },
  ];
}

export function getMonthlySummary(transactions) {
  const map = new Map();

  for (const tx of transactions) {
    if (!tx.date || typeof tx.date !== 'string') continue;
    const monthKey = tx.date.slice(0, 7); // YYYY-MM
    if (!/^\d{4}-\d{2}$/.test(monthKey)) continue;

    if (!map.has(monthKey)) {
      const [year, month] = monthKey.split('-');
      const d = new Date(Number(year), Number(month) - 1, 1);
      const label = d.toLocaleDateString('en-US', {
        month: 'short',
        year: '2-digit',
      });
      map.set(monthKey, {
        monthKey,
        month: label,
        income: 0,
        expenses: 0,
      });
    }

    const entry = map.get(monthKey);
    const amount = Number(tx.amount) || 0;
    if (tx.type === 'income') {
      entry.income += amount;
    } else if (tx.type === 'expense') {
      entry.expenses += amount;
    }
  }

  return Array.from(map.values()).sort((a, b) =>
    a.monthKey.localeCompare(b.monthKey)
  );
}
