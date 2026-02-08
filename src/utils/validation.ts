// Input validation utility

export function validateGoalAmount(amount: number): { valid: boolean; error: string | null } {
  if (amount < 0) {
    return { valid: false, error: 'Amount cannot be negative' };
  }
  if (amount === 0) {
    return { valid: false, error: 'Please enter an amount greater than 0' };
  }
  if (amount > 1000000000) {
    return { valid: false, error: 'Amount exceeds maximum limit' };
  }
  return { valid: true, error: null };
}

export function validateSavingsAmount(
  amount: number,
  currentSaved: number,
  goalTarget: number
): { valid: boolean; error: string | null } {
  if (amount < 0) {
    return { valid: false, error: 'Amount cannot be negative' };
  }
  const newTotal = currentSaved + amount;
  if (newTotal > goalTarget) {
    return { 
      valid: false, 
      error: `Cannot exceed goal amount. Maximum you can add: ${goalTarget - currentSaved}` 
    };
  }
  return { valid: true, error: null };
}

export function validateGoalName(name: string): { valid: boolean; error: string | null } {
  if (!name.trim()) {
    return { valid: false, error: 'Goal name is required' };
  }
  if (name.length > 50) {
    return { valid: false, error: 'Goal name must be 50 characters or less' };
  }
  return { valid: true, error: null };
}
