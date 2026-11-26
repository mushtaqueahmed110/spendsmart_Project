import { useNavigate } from 'react-router-dom';
import TransactionForm from '../components/TransactionForm';

export default function AddTransaction() {
  const navigate = useNavigate();

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Add Transaction
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Record a new income or expense entry to update your balance and reports
        </p>
      </div>

      <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
        <TransactionForm
          onSuccess={() => navigate('/transactions')}
          onCancel={() => navigate(-1)}
        />
      </div>
    </div>
  );
}
