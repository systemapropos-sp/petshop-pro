import { useState, useCallback } from 'react';
import type { Customer, CustomerLoan } from '@/types';

const DEMO_CUSTOMERS: Customer[] = [
  { id: 'c1', name: 'María García', email: 'maria@email.com', phone: '+52 555 123 4567', address: 'Av. Reforma 123', city: 'CDMX', registered_at: '2024-01-15', total_orders: 12, total_spent: 1240.50, status: 'active', credit_limit: 5000, outstanding_balance: 0, notes: 'Cliente frecuente' },
  { id: 'c2', name: 'Carlos López', email: 'carlos@email.com', phone: '+52 555 987 6543', address: 'Calle Juárez 456', city: 'Guadalajara', registered_at: '2024-03-20', total_orders: 5, total_spent: 450.00, status: 'active', credit_limit: 2000, outstanding_balance: 350.00, notes: '' },
  { id: 'c3', name: 'Ana Martínez', email: 'ana@email.com', phone: '+52 555 456 7890', address: 'Blvd. Hidalgo 789', city: 'Monterrey', registered_at: '2024-06-10', total_orders: 8, total_spent: 890.00, status: 'active', credit_limit: 3000, outstanding_balance: 0, notes: '' },
  { id: 'c4', name: 'Pedro Ruiz', email: 'pedro@email.com', phone: '+52 555 222 3333', address: 'Calle Morelos 321', city: 'Puebla', registered_at: '2024-08-05', total_orders: 2, total_spent: 120.00, status: 'inactive', credit_limit: 0, outstanding_balance: 0, notes: 'Inactivo desde octubre' },
  { id: 'c5', name: 'Laura Torres', email: 'laura@email.com', phone: '+52 555 777 8888', address: 'Av. Insurgentes 555', city: 'CDMX', registered_at: '2024-09-12', total_orders: 15, total_spent: 2100.00, status: 'active', credit_limit: 10000, outstanding_balance: 1250.00, notes: 'VIP' },
];

const DEMO_LOANS: CustomerLoan[] = [
  { id: 'l1', customer_id: 'c2', customer_name: 'Carlos López', amount: 500, interest_rate: 5, term_months: 3, monthly_payment: 175, total_to_pay: 525, status: 'active', start_date: '2025-01-01', end_date: '2025-04-01', next_payment_date: '2025-02-01', payments_made: 1, remaining_payments: 2, notes: 'Primera vez con préstamo' },
  { id: 'l2', customer_id: 'c5', customer_name: 'Laura Torres', amount: 2000, interest_rate: 3, term_months: 6, monthly_payment: 343.33, total_to_pay: 2060, status: 'active', start_date: '2025-01-15', end_date: '2025-07-15', next_payment_date: '2025-02-15', payments_made: 0, remaining_payments: 6, notes: '' },
  { id: 'l3', customer_id: 'c1', customer_name: 'María García', amount: 800, interest_rate: 4, term_months: 4, monthly_payment: 208, total_to_pay: 832, status: 'paid', start_date: '2024-10-01', end_date: '2025-02-01', next_payment_date: '', payments_made: 4, remaining_payments: 0, notes: 'Pagado a tiempo' },
];

export function useCustomers() {
  const [customers, setCustomers] = useState<Customer[]>(DEMO_CUSTOMERS);
  const [loans, setLoans] = useState<CustomerLoan[]>(DEMO_LOANS);
  const [loading] = useState(false);

  const addCustomer = useCallback((customer: Omit<Customer, 'id' | 'registered_at' | 'total_orders' | 'total_spent'>) => {
    const newCustomer = { ...customer, id: 'c-' + Date.now(), registered_at: new Date().toISOString(), total_orders: 0, total_spent: 0 } as Customer;
    setCustomers((prev) => [newCustomer, ...prev]);
    return newCustomer;
  }, []);

  const updateCustomer = useCallback((id: string, updates: Partial<Customer>) => {
    setCustomers((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)));
  }, []);

  const deleteCustomer = useCallback((id: string) => {
    setCustomers((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const addLoan = useCallback((loan: Omit<CustomerLoan, 'id'>) => {
    const newLoan = { ...loan, id: 'l-' + Date.now() } as CustomerLoan;
    setLoans((prev) => [newLoan, ...prev]);
    setCustomers((prev) => prev.map((c) => c.id === loan.customer_id ? { ...c, outstanding_balance: (c.outstanding_balance || 0) + loan.amount } : c));
    return newLoan;
  }, []);

  const updateLoanStatus = useCallback((id: string, status: CustomerLoan['status']) => {
    setLoans((prev) => prev.map((l) => l.id === id ? { ...l, status } : l));
  }, []);

  const recordPayment = useCallback((loanId: string) => {
    setLoans((prev) => prev.map((l) => {
      if (l.id !== loanId) return l;
      const newPayments = l.payments_made + 1;
      const newRemaining = Math.max(0, l.remaining_payments - 1);
      const newStatus = newRemaining === 0 ? 'paid' : l.status;
      const nextDate = newRemaining > 0 ? new Date(new Date().setMonth(new Date().getMonth() + 1)).toISOString().split('T')[0] : '';
      return { ...l, payments_made: newPayments, remaining_payments: newRemaining, status: newStatus, next_payment_date: nextDate };
    }));
  }, []);

  return { customers, loans, loading, addCustomer, updateCustomer, deleteCustomer, addLoan, updateLoanStatus, recordPayment };
}
