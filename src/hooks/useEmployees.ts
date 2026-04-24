import { useState, useCallback } from 'react';
import type { Employee } from '@/types';

const DEMO_EMPLOYEES: Employee[] = [
  { id: 'e1', name: 'Juan Pérez', email: 'juan.perez@petshop.com', phone: '+52 555 111 2222', position: 'Gerente de Tienda', department: 'Administración', salary: 25000, hire_date: '2023-01-10', status: 'active', address: 'Calle Principal 100', emergency_contact: 'Ana Pérez', emergency_phone: '+52 555 111 3333', notes: '' },
  { id: 'e2', name: 'Sofía Ramírez', email: 'sofia.ramirez@petshop.com', phone: '+52 555 222 3333', position: 'Vendedora', department: 'Ventas', salary: 12000, hire_date: '2023-06-15', status: 'active', address: 'Av. Centro 200', emergency_contact: 'Marco Ramírez', emergency_phone: '+52 555 222 4444', notes: 'Excelente con clientes' },
  { id: 'e3', name: 'Diego Herrera', email: 'diego.herrera@petshop.com', phone: '+52 555 333 4444', position: 'Cajero', department: 'Ventas', salary: 10000, hire_date: '2024-02-01', status: 'active', address: 'Calle Norte 300', emergency_contact: 'Lucía Herrera', emergency_phone: '+52 555 333 5555', notes: '' },
  { id: 'e4', name: 'Carmen Soto', email: 'carmen.soto@petshop.com', phone: '+52 555 444 5555', position: 'Veterinaria', department: 'Servicios', salary: 28000, hire_date: '2023-03-20', status: 'on_leave', address: 'Blvd. Sur 400', emergency_contact: 'José Soto', emergency_phone: '+52 555 444 6666', notes: 'Licencia por maternidad' },
  { id: 'e5', name: 'Roberto Díaz', email: 'roberto.diaz@petshop.com', phone: '+52 555 555 6666', position: 'Almacenista', department: 'Logística', salary: 11000, hire_date: '2024-05-10', status: 'active', address: 'Calle Este 500', emergency_contact: 'Elena Díaz', emergency_phone: '+52 555 555 7777', notes: '' },
];

export function useEmployees() {
  const [employees, setEmployees] = useState<Employee[]>(DEMO_EMPLOYEES);
  const [loading] = useState(false);

  const addEmployee = useCallback((employee: Omit<Employee, 'id'>) => {
    const newEmployee = { ...employee, id: 'e-' + Date.now() } as Employee;
    setEmployees((prev) => [newEmployee, ...prev]);
    return newEmployee;
  }, []);

  const updateEmployee = useCallback((id: string, updates: Partial<Employee>) => {
    setEmployees((prev) => prev.map((e) => (e.id === id ? { ...e, ...updates } : e)));
  }, []);

  const deleteEmployee = useCallback((id: string) => {
    setEmployees((prev) => prev.filter((e) => e.id !== id));
  }, []);

  return { employees, loading, addEmployee, updateEmployee, deleteEmployee };
}
