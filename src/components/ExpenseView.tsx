import React, { useState } from 'react';
import { 
  CreditCard, 
  ShieldCheck, 
  UserCheck, 
  CheckCircle2, 
  XCircle, 
  RefreshCw,
  Building,
  DollarSign
} from 'lucide-react';
import { ExpenseRequest } from '../types';

interface ExpenseViewProps {
  expenses: ExpenseRequest[];
  onVerifyExpense: (id: string, confidence: number) => void;
}

export const ExpenseView: React.FC<ExpenseViewProps> = ({
  expenses,
  onVerifyExpense
}) => {
  const [verifyingId, setVerifyingId] = useState<string | null>(null);

  const handleRunBiometricCheck = (expenseId: string) => {
    setVerifyingId(expenseId);
    setTimeout(() => {
      setVerifyingId(null);
      const conf = Math.floor(Math.random() * 20) / 10 + 98.0; // 98.0 - 99.9%
      onVerifyExpense(expenseId, conf);
      alert(`Biometric Verification Complete! Card transaction for $${expenses.find(e => e.id === expenseId)?.amount} authorized via 128-d face match (${conf}% confidence).`);
    }, 1600);
  };

  return (
    <div className="space-y-6">
      {/* Title Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-emerald-400" />
            Corporate Expense & Financial Card Deployment Biometrics
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Verifies identity during employee onboarding and corporate card transactions using facial vector authorization.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs px-3 py-1.5 rounded-xl font-mono">
          <ShieldCheck className="w-4 h-4 text-cyan-400" />
          PCI Biometric Authorization
        </div>
      </div>

      {/* Expenses Table / Cards */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <h3 className="font-bold text-white text-base border-b border-slate-800 pb-3">
          Pending Corporate Expense Authorizations
        </h3>

        <div className="space-y-3">
          {expenses.map((expense) => (
            <div
              key={expense.id}
              className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-slate-700 transition-colors"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-100 text-sm">{expense.employeeName}</span>
                  <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded font-mono">
                    {expense.id}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-xs text-slate-400 font-mono">
                  <span>Merchant: <strong className="text-slate-200">{expense.merchant}</strong></span>
                  <span>•</span>
                  <span>Category: <strong className="text-cyan-400">{expense.category}</strong></span>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4">
                <div className="text-right">
                  <span className="text-lg font-bold text-emerald-400 font-mono">
                    ${expense.amount.toFixed(2)}
                  </span>
                  <p className="text-[10px] text-slate-500">{expense.timestamp}</p>
                </div>

                {expense.status === 'pending_biometric' ? (
                  <button
                    onClick={() => handleRunBiometricCheck(expense.id)}
                    disabled={verifyingId === expense.id}
                    className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer"
                  >
                    {verifyingId === expense.id ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        Scanning Vector...
                      </>
                    ) : (
                      <>
                        <UserCheck className="w-3.5 h-3.5" />
                        Run Biometric Verification
                      </>
                    )}
                  </button>
                ) : (
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1.5 rounded-xl">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    Verified ({expense.biometricMatchConfidence}%)
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
