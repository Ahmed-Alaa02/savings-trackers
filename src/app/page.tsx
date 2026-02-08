"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  IoAdd,
  IoWallet,
  IoStatsChart,
  IoTrophy,
  IoSparkles,
} from "react-icons/io5";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { GoalList } from "@/components/goals/GoalList";
import { AddGoalModal } from "@/components/goals/AddGoalModal";
import { GoalForm } from "@/components/goals/GoalForm";
import { SavingsInput } from "@/components/savings/SavingsInput";
import { SavingSuggestion } from "@/components/savings/SavingSuggestion";
import { ChartVisualization } from "@/components/charts/ChartVisualization";
import { ProgressCircle } from "@/components/progress/ProgressCircle";
import { useGoalsContext } from "@/context/GoalsContext";
import { formatCurrency } from "@/utils/currency";
import { calculateProgress } from "@/utils/calculations";
import { Goal, GoalFormData } from "@/types";

export default function Home() {
  const {
    goals,
    createGoal,
    updateGoal,
    deleteGoal,
    addSavings,
    withdrawSavings,
    resetGoal,
  } = useGoalsContext();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isSavingsModalOpen, setIsSavingsModalOpen] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null);
  const [showChart, setShowChart] = useState(false);

  // Calculate totals
  const stats = useMemo(() => {
    const totalSaved = goals.reduce((sum, g) => sum + g.savedAmount, 0);
    const totalGoal = goals.reduce((sum, g) => sum + g.targetAmount, 0);
    const completedCount = goals.filter((g) => g.isCompleted).length;
    const overallProgress = totalGoal > 0 ? (totalSaved / totalGoal) * 100 : 0;

    return { totalSaved, totalGoal, completedCount, overallProgress };
  }, [goals]);

  const handleCreateGoal = (data: GoalFormData) => {
    createGoal(data);
    setIsAddModalOpen(false);
  };

  const handleEditGoal = (goal: Goal) => {
    setSelectedGoal(goal);
    setIsEditModalOpen(true);
  };

  const handleUpdateGoal = (data: GoalFormData) => {
    if (selectedGoal) {
      updateGoal(selectedGoal.id, data);
      setIsEditModalOpen(false);
      setSelectedGoal(null);
    }
  };

  const handleDeleteGoal = (id: string) => {
    if (confirm("Are you sure you want to delete this goal?")) {
      deleteGoal(id);
    }
  };

  const handleOpenSavings = (goal: Goal) => {
    setSelectedGoal(goal);
    setIsSavingsModalOpen(true);
  };

  const handleAddSavings = (amount: number) => {
    if (selectedGoal) {
      addSavings(selectedGoal.id, amount);
    }
  };

  const handleWithdraw = (amount: number) => {
    if (selectedGoal) {
      withdrawSavings(selectedGoal.id, amount);
    }
  };

  const handleReset = (id: string) => {
    if (
      confirm(
        "Are you sure you want to reset this goal? All savings history will be cleared.",
      )
    ) {
      resetGoal(id);
    }
  };

  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-white/5 dark:bg-black/10 border-b border-white/10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <motion.div
              className="flex items-center gap-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="p-2 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 shadow-lg shadow-violet-500/30">
                <IoWallet className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800 dark:text-white">
                  Savings Tracker
                </h1>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Track your financial goals
                </p>
              </div>
            </motion.div>

            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Button
                onClick={() => setIsAddModalOpen(true)}
                icon={<IoAdd className="w-5 h-5" />}
              >
                <span className="hidden sm:inline">Add Goal</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Stats Overview */}
      <section className="container mx-auto px-4 py-8">
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          {/* Overall Progress */}
          <div className="col-span-2 md:col-span-1 p-6 rounded-2xl bg-white/10 dark:bg-white/5 backdrop-blur-xl border border-white/20 flex flex-col items-center justify-center">
            <ProgressCircle progress={stats.overallProgress} size={80} />
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Overall Progress
            </p>
          </div>

          {/* Total Saved */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-green-500/10 border border-emerald-500/20 backdrop-blur-xl">
            <div className="flex items-center gap-2 text-emerald-500">
              <IoWallet className="w-5 h-5" />
              <span className="text-sm font-medium">Total Saved</span>
            </div>
            <p className="mt-2 text-2xl font-bold text-gray-800 dark:text-white">
              {formatCurrency(stats.totalSaved, "USD")}
            </p>
          </div>

          {/* Goals Target */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-violet-500/20 to-indigo-500/10 border border-violet-500/20 backdrop-blur-xl">
            <div className="flex items-center gap-2 text-violet-500">
              <IoSparkles className="w-5 h-5" />
              <span className="text-sm font-medium">Goals Target</span>
            </div>
            <p className="mt-2 text-2xl font-bold text-gray-800 dark:text-white">
              {formatCurrency(stats.totalGoal, "USD")}
            </p>
          </div>

          {/* Completed */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/10 border border-amber-500/20 backdrop-blur-xl">
            <div className="flex items-center gap-2 text-amber-500">
              <IoTrophy className="w-5 h-5" />
              <span className="text-sm font-medium">Completed</span>
            </div>
            <p className="mt-2 text-2xl font-bold text-gray-800 dark:text-white">
              {stats.completedCount} / {goals.length}
            </p>
          </div>
        </motion.div>
      </section>

      {/* Chart Toggle */}
      {goals.length > 0 && (
        <section className="container mx-auto px-4 pb-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white flex items-center gap-2">
              <IoStatsChart className="w-5 h-5 text-violet-500" />
              Progress Chart
            </h2>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setShowChart(!showChart)}
            >
              {showChart ? "Hide Chart" : "Show Chart"}
            </Button>
          </div>

          {showChart && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
            >
              <ChartVisualization goals={goals} />
            </motion.div>
          )}
        </section>
      )}

      {/* Goals List */}
      <section className="container mx-auto px-4 pb-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
            <IoWallet className="w-5 h-5 text-violet-500" />
            Your Goals
          </h2>

          <GoalList
            goals={goals}
            onEdit={handleEditGoal}
            onDelete={handleDeleteGoal}
            onAddSavings={handleOpenSavings}
            onReset={handleReset}
          />
        </motion.div>
      </section>

      {/* Add Goal Modal */}
      <AddGoalModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSubmit={handleCreateGoal}
      />

      {/* Edit Goal Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedGoal(null);
        }}
        title="Edit Goal"
      >
        {selectedGoal && (
          <div className="space-y-6">
            <GoalForm
              onSubmit={handleUpdateGoal}
              initialData={{
                name: selectedGoal.name,
                targetAmount: selectedGoal.targetAmount,
                currency: selectedGoal.currency,
                deadline: selectedGoal.deadline,
              }}
              isEditing
              onCancel={() => {
                setIsEditModalOpen(false);
                setSelectedGoal(null);
              }}
            />
            <SavingSuggestion goal={selectedGoal} />
          </div>
        )}
      </Modal>

      {/* Savings Modal */}
      <Modal
        isOpen={isSavingsModalOpen}
        onClose={() => {
          setIsSavingsModalOpen(false);
          setSelectedGoal(null);
        }}
        title="Update Savings"
      >
        {selectedGoal && (
          <div className="space-y-6">
            <SavingsInput
              goal={selectedGoal}
              onAddSavings={handleAddSavings}
              onWithdraw={handleWithdraw}
              onClose={() => {
                setIsSavingsModalOpen(false);
                setSelectedGoal(null);
              }}
            />
            <SavingSuggestion goal={selectedGoal} />
          </div>
        )}
      </Modal>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 text-center text-sm text-gray-500 dark:text-gray-400">
        <p>💰 Start saving today, achieve your dreams tomorrow.</p>
      </footer>
    </main>
  );
}
