"use client";

import { GoalForm } from "./GoalForm";
import { Modal } from "@/components/ui/Modal";
import { GoalFormData } from "@/types";

interface AddGoalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: GoalFormData) => void;
}

export function AddGoalModal({ isOpen, onClose, onSubmit }: AddGoalModalProps) {
  const handleSubmit = (data: GoalFormData) => {
    onSubmit(data);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create New Goal">
      <GoalForm onSubmit={handleSubmit} onCancel={onClose} />
    </Modal>
  );
}
