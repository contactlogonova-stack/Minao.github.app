// Simple simulation of a backend wallet
const WALLET_KEY = 'nano_banana_wallet_v1';
const HISTORY_KEY = 'nano_banana_history_v1';

export const getBalance = (): number => {
  const stored = localStorage.getItem(WALLET_KEY);
  return stored ? parseInt(stored, 10) : 10; // Start with 10 free tokens
};

export const deductToken = (): boolean => {
  const current = getBalance();
  if (current > 0) {
    localStorage.setItem(WALLET_KEY, (current - 1).toString());
    return true;
  }
  return false;
};

export const addTokens = (amount: number) => {
  const current = getBalance();
  localStorage.setItem(WALLET_KEY, (current + amount).toString());
  
  // Record Transaction
  const history = getHistory();
  history.unshift({
    date: new Date().toISOString(),
    amount: amount,
    type: 'purchase'
  });
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
};

export const getHistory = (): any[] => {
  const stored = localStorage.getItem(HISTORY_KEY);
  return stored ? JSON.parse(stored) : [];
};

// Simulate Money Fusion Payment
export const processPayment = async (packId: string, amount: number): Promise<boolean> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      addTokens(amount);
      resolve(true);
    }, 1500); // 1.5s fake delay
  });
};