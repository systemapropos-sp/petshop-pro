export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  stock: number;
  created_at?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface OrderItem {
  product_id: string;
  product_name: string;
  quantity: number;
  unit_price: number;
}

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface Order {
  id: string;
  order_number: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  address: string;
  total: number;
  status: OrderStatus;
  items: OrderItem[];
  created_at?: string;
  updated_at?: string;
}

export interface User {
  id: string;
  email: string;
  role: 'admin' | 'customer';
}

// ========== NUEVOS TIPOS PARA ADMIN ==========

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  registered_at: string;
  total_orders: number;
  total_spent: number;
  status: 'active' | 'inactive';
  credit_limit?: number;
  outstanding_balance?: number;
  notes?: string;
}

export interface CustomerLoan {
  id: string;
  customer_id: string;
  customer_name: string;
  amount: number;
  interest_rate: number;
  term_months: number;
  monthly_payment: number;
  total_to_pay: number;
  status: 'active' | 'paid' | 'overdue' | 'cancelled';
  start_date: string;
  end_date: string;
  next_payment_date: string;
  payments_made: number;
  remaining_payments: number;
  notes?: string;
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  position: string;
  department: string;
  salary: number;
  hire_date: string;
  status: 'active' | 'inactive' | 'on_leave';
  address: string;
  emergency_contact: string;
  emergency_phone: string;
  avatar?: string;
  notes?: string;
}

export interface InventoryMovement {
  id: string;
  product_id: string;
  product_name: string;
  type: 'in' | 'out' | 'adjustment';
  quantity: number;
  reason: string;
  previous_stock: number;
  new_stock: number;
  date: string;
  user: string;
}

export interface Purchase {
  id: string;
  purchase_number: string;
  supplier_name: string;
  supplier_email: string;
  supplier_phone: string;
  items: PurchaseItem[];
  subtotal: number;
  tax: number;
  total: number;
  status: 'pending' | 'received' | 'cancelled';
  date: string;
  delivery_date?: string;
  notes?: string;
}

export interface PurchaseItem {
  product_id: string;
  product_name: string;
  quantity: number;
  unit_cost: number;
  total: number;
}

export interface Supplier {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  tax_id: string;
  category: string;
  status: 'active' | 'inactive';
  total_purchases: number;
  total_spent: number;
  notes?: string;
}

export interface CompanySettings {
  name: string;
  logo: string;
  tax_id: string;
  address: string;
  phone: string;
  email: string;
  currency: string;
  timezone: string;
}
