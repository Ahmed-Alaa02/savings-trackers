"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { IoAddCircle, IoCalendar, IoWallet, IoPricetag } from "react-icons/io5";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { GoalFormData } from "@/types";
import { CURRENCIES } from "@/utils/currency";
import { validateGoalName, validateGoalAmount } from "@/utils/validation";

interface GoalFormProps {
  onSubmit: (data: GoalFormData) => void;
  initialData?: Partial<GoalFormData>;
  isEditing?: boolean;
  onCancel?: () => void;
}

export function GoalForm({
  onSubmit,
  initialData,
  isEditing = false,
  onCancel,
}: GoalFormProps) {
  const [name, setName] = useState(initialData?.name || "");
  const [targetAmount, setTargetAmount] = useState(
    initialData?.targetAmount?.toString() || "",
  );
  const [currency, setCurrency] = useState(initialData?.currency || "USD");
  const [deadline, setDeadline] = useState(initialData?.deadline || "");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: Record<string, string> = {};

    const nameValidation = validateGoalName(name);
    if (!nameValidation.valid) {
      newErrors.name = nameValidation.error!;
    }

    const amountValidation = validateGoalAmount(parseFloat(targetAmount) || 0);
    if (!amountValidation.valid) {
      newErrors.targetAmount = amountValidation.error!;
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmit({
      name,
      targetAmount: parseFloat(targetAmount),
      currency,
      deadline: deadline || null,
    });

    if (!isEditing) {
      setName("");
      setTargetAmount("");
      setDeadline("");
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="space-y-5"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Input
        label="Goal Name"
        placeholder="e.g., Vacation Fund, New Car, Emergency Fund"
        value={name}
        onChange={(e) => {
          setName(e.target.value);
          if (errors.name) setErrors({ ...errors, name: "" });
        }}
        error={errors.name}
        icon={<IoPricetag className="w-4 h-4" />}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Target Amount"
          type="number"
          placeholder="5000"
          min="0"
          step="0.01"
          value={targetAmount}
          onChange={(e) => {
            setTargetAmount(e.target.value);
            if (errors.targetAmount) setErrors({ ...errors, targetAmount: "" });
          }}
          error={errors.targetAmount}
          icon={<IoWallet className="w-4 h-4" />}
        />

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
            Currency
          </label>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="
              w-full px-4 py-2.5 rounded-xl
              bg-white/10 dark:bg-white/5 
              backdrop-blur-sm 
              border border-white/20 dark:border-white/10
              text-gray-800 dark:text-white 
              focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500
              transition-all duration-200
            "
          >
            {CURRENCIES.map((curr) => (
              <option
                key={curr.code}
                value={curr.code}
                className="bg-gray-800 text-white"
              >
                {curr.symbol} {curr.code} - {curr.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <Input
        label="Deadline (Optional)"
        type="date"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
        icon={<IoCalendar className="w-4 h-4" />}
        min={new Date().toISOString().split("T")[0]}
      />

      <div className="flex gap-3 pt-2">
        <Button type="submit" icon={<IoAddCircle className="w-5 h-5" />}>
          {isEditing ? "Update Goal" : "Create Goal"}
        </Button>
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </motion.form>
  );
}
