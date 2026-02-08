"use client";

import { useState } from "react";
import { IoAdd, IoRemove, IoWallet } from "react-icons/io5";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Goal } from "@/types";
import { formatCurrency } from "@/utils/currency";
import { validateSavingsAmount } from "@/utils/validation";
import { calculateRemaining } from "@/utils/calculations";

interface SavingsInputProps {
  goal: Goal;
  onAddSavings: (amount: number) => void;
  onWithdraw: (amount: number) => void;
  onClose: () => void;
}

export function SavingsInput({
  goal,
  onAddSavings,
  onWithdraw,
  onClose,
}: SavingsInputProps) {
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");
  const [mode, setMode] = useState<"add" | "withdraw">("add");

  const remaining = calculateRemaining(goal.savedAmount, goal.targetAmount);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const numAmount = parseFloat(amount);

    if (isNaN(numAmount) || numAmount <= 0) {
      setError("Please enter a valid amount");
      return;
    }

    if (mode === "add") {
      const validation = validateSavingsAmount(
        numAmount,
        goal.savedAmount,
        goal.targetAmount,
      );
      if (!validation.valid) {
        setError(validation.error!);
        return;
      }
      onAddSavings(numAmount);
    } else {
      if (numAmount > goal.savedAmount) {
        setError(
          `Cannot withdraw more than saved amount (${formatCurrency(goal.savedAmount, goal.currency)})`,
        );
        return;
      }
      onWithdraw(numAmount);
    }

    setAmount("");
    setError("");
    onClose();
  };

  const quickAmounts = [10, 50, 100, 500];

  return (
    <div className="space-y-5">
      {/* Goal info */}
      <div className="p-4 rounded-xl bg-violet-500/10 border border-violet-500/20">
        <h4 className="font-semibold text-gray-800 dark:text-white">
          {goal.name}
        </h4>
        <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
          <div>
            <span className="text-gray-500 dark:text-gray-400">
              Current Savings:
            </span>
            <span className="ml-2 font-semibold text-emerald-500">
              {formatCurrency(goal.savedAmount, goal.currency)}
            </span>
          </div>
          <div>
            <span className="text-gray-500 dark:text-gray-400">Remaining:</span>
            <span className="ml-2 font-semibold text-amber-500">
              {formatCurrency(remaining, goal.currency)}
            </span>
          </div>
        </div>
      </div>

      {/* Mode toggle */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setMode("add")}
          className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${
            mode === "add"
              ? "bg-emerald-500 text-white"
              : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400"
          }`}
        >
          <IoAdd className="inline w-4 h-4 mr-1" />
          Add
        </button>
        <button
          type="button"
          onClick={() => setMode("withdraw")}
          className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${
            mode === "withdraw"
              ? "bg-amber-500 text-white"
              : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400"
          }`}
        >
          <IoRemove className="inline w-4 h-4 mr-1" />
          Withdraw
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label={mode === "add" ? "Amount to Add" : "Amount to Withdraw"}
          type="number"
          placeholder="Enter amount"
          min="0"
          step="0.01"
          value={amount}
          onChange={(e) => {
            setAmount(e.target.value);
            setError("");
          }}
          error={error}
          icon={<IoWallet className="w-4 h-4" />}
        />

        {/* Quick amounts */}
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
            Quick amounts:
          </p>
          <div className="flex flex-wrap gap-2">
            {quickAmounts.map((quickAmount) => (
              <button
                key={quickAmount}
                type="button"
                onClick={() => setAmount(quickAmount.toString())}
                className="px-3 py-1.5 text-sm rounded-lg bg-white/10 dark:bg-white/5 border border-white/20 hover:bg-white/20 transition-colors"
              >
                {formatCurrency(quickAmount, goal.currency)}
              </button>
            ))}
            {mode === "add" && remaining > 0 && (
              <button
                type="button"
                onClick={() => setAmount(remaining.toString())}
                className="px-3 py-1.5 text-sm rounded-lg bg-violet-500/20 text-violet-500 border border-violet-500/30 hover:bg-violet-500/30 transition-colors"
              >
                Max ({formatCurrency(remaining, goal.currency)})
              </button>
            )}
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <Button
            type="submit"
            variant={mode === "add" ? "primary" : "secondary"}
            icon={
              mode === "add" ? (
                <IoAdd className="w-5 h-5" />
              ) : (
                <IoRemove className="w-5 h-5" />
              )
            }
          >
            {mode === "add" ? "Add Savings" : "Withdraw"}
          </Button>
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}
