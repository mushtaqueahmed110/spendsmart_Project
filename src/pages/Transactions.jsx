import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import TransactionTable from '../components/TransactionTable';
import { useTransactions } from '../context/TransactionContext';

export default function Transactions() {
  const { transactions } = useTransactions();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Transactions
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Search, filter, sort, and manage all recorded entries ({transactions.length}{' '}
            total)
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

      <TransactionTable />
    </div>
  );
}
