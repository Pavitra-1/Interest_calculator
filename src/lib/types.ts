export type Transaction = {
  id: string;
  personId: string;
  name: string;
  amount: number;
  interestRate: number;
  date: Date;
  dueDate: Date;
  type: 'given' | 'taken';
  paymentMode: 'Cash' | 'Bank Transfer' | 'UPI';
  status: 'Pending' | 'Paid' | 'Overdue';
  interestType: 'simple' | 'compound';
  calculatedInterest: number;
  totalPayable: number;
};

export type Person = {
  id: string;
  name: string;
  contact: string;
  avatarUrl: string;
  email: string;
};
