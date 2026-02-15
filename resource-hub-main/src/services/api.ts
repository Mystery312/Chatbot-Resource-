// Resource Management System - API Service Layer
// This file contains placeholder functions for backend integration
// Replace these with actual API calls to your Python backend

import type {
  Employee,
  Equipment,
  InventoryItem,
  Room,
  Booking,
  DashboardStats,
  User,
} from '@/types/resources';

// ============================================
// AUTHENTICATION API
// TODO: Connect to your Python backend
// ============================================

export async function loginUser(email: string, password: string): Promise<User | null> {
  // PLACEHOLDER: Replace with actual API call
  // Example: return await fetch('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) })
  console.log('API: loginUser called with:', email);
  
  // Mock response for UI testing
  if (email === 'admin@company.com' && password === 'admin') {
    return { id: '1', email, name: 'Admin User', role: 'admin' };
  }
  if (email === 'user@company.com' && password === 'user') {
    return { id: '2', email, name: 'Regular User', role: 'user' };
  }
  return null;
}

export async function logoutUser(): Promise<void> {
  // PLACEHOLDER: Replace with actual API call
  console.log('API: logoutUser called');
}

// ============================================
// DASHBOARD API
// ============================================

export async function getDashboardStats(): Promise<DashboardStats> {
  // PLACEHOLDER: Replace with actual API call
  console.log('API: getDashboardStats called');
  
  return {
    totalEmployees: 45,
    activeEmployees: 42,
    totalEquipment: 120,
    availableEquipment: 85,
    lowStockItems: 8,
    totalRooms: 12,
    roomsInUse: 5,
    todayBookings: 7,
  };
}

// ============================================
// EMPLOYEES API
// ============================================

export async function getEmployees(): Promise<Employee[]> {
  // PLACEHOLDER: Replace with actual API call
  console.log('API: getEmployees called');
  
  return [
    { id: '1', name: 'John Smith', email: 'john@company.com', department: 'Engineering', position: 'Developer', status: 'active', hireDate: '2022-03-15' },
    { id: '2', name: 'Sarah Johnson', email: 'sarah@company.com', department: 'Marketing', position: 'Manager', status: 'active', hireDate: '2021-07-20' },
    { id: '3', name: 'Mike Brown', email: 'mike@company.com', department: 'Sales', position: 'Representative', status: 'on-leave', hireDate: '2023-01-10' },
    { id: '4', name: 'Emily Davis', email: 'emily@company.com', department: 'HR', position: 'Coordinator', status: 'active', hireDate: '2022-11-05' },
    { id: '5', name: 'Tom Wilson', email: 'tom@company.com', department: 'Engineering', position: 'Lead', status: 'active', hireDate: '2020-06-18' },
  ];
}

export async function createEmployee(employee: Omit<Employee, 'id'>): Promise<Employee> {
  // PLACEHOLDER: Replace with actual API call
  console.log('API: createEmployee called with:', employee);
  return { ...employee, id: Date.now().toString() };
}

export async function updateEmployee(id: string, employee: Partial<Employee>): Promise<Employee> {
  // PLACEHOLDER: Replace with actual API call
  console.log('API: updateEmployee called with:', id, employee);
  return { id, ...employee } as Employee;
}

export async function deleteEmployee(id: string): Promise<void> {
  // PLACEHOLDER: Replace with actual API call
  console.log('API: deleteEmployee called with:', id);
}

// ============================================
// EQUIPMENT API
// ============================================

export async function getEquipment(): Promise<Equipment[]> {
  // PLACEHOLDER: Replace with actual API call
  console.log('API: getEquipment called');
  
  return [
    { id: '1', name: 'Dell Laptop XPS 15', category: 'Computer', status: 'in-use', assignedTo: 'John Smith', location: 'Floor 2', serialNumber: 'DL-2024-001' },
    { id: '2', name: 'HP Printer Pro', category: 'Printer', status: 'available', assignedTo: null, location: 'Floor 1', serialNumber: 'HP-2023-045' },
    { id: '3', name: 'Cisco Router', category: 'Network', status: 'in-use', assignedTo: null, location: 'Server Room', serialNumber: 'CR-2022-112' },
    { id: '4', name: 'Projector Epson', category: 'AV Equipment', status: 'available', assignedTo: null, location: 'Conference Room A', serialNumber: 'EP-2024-007' },
    { id: '5', name: 'MacBook Pro 14', category: 'Computer', status: 'maintenance', assignedTo: 'Sarah Johnson', location: 'IT Dept', serialNumber: 'MB-2024-033' },
  ];
}

export async function createEquipment(equipment: Omit<Equipment, 'id'>): Promise<Equipment> {
  // PLACEHOLDER: Replace with actual API call
  console.log('API: createEquipment called with:', equipment);
  return { ...equipment, id: Date.now().toString() };
}

export async function updateEquipment(id: string, equipment: Partial<Equipment>): Promise<Equipment> {
  // PLACEHOLDER: Replace with actual API call
  console.log('API: updateEquipment called with:', id, equipment);
  return { id, ...equipment } as Equipment;
}

export async function deleteEquipment(id: string): Promise<void> {
  // PLACEHOLDER: Replace with actual API call
  console.log('API: deleteEquipment called with:', id);
}

// ============================================
// INVENTORY API
// ============================================

export async function getInventory(): Promise<InventoryItem[]> {
  // PLACEHOLDER: Replace with actual API call
  console.log('API: getInventory called');
  
  return [
    { id: '1', name: 'A4 Paper', category: 'Office Supplies', quantity: 500, reorderLevel: 100, location: 'Storage A', unit: 'reams' },
    { id: '2', name: 'Ink Cartridges', category: 'Printer Supplies', quantity: 15, reorderLevel: 20, location: 'Storage B', unit: 'units' },
    { id: '3', name: 'USB Cables', category: 'Electronics', quantity: 45, reorderLevel: 10, location: 'IT Storage', unit: 'units' },
    { id: '4', name: 'Cleaning Supplies', category: 'Maintenance', quantity: 8, reorderLevel: 15, location: 'Janitor Room', unit: 'sets' },
    { id: '5', name: 'Notebooks', category: 'Office Supplies', quantity: 200, reorderLevel: 50, location: 'Storage A', unit: 'units' },
  ];
}

export async function createInventoryItem(item: Omit<InventoryItem, 'id'>): Promise<InventoryItem> {
  // PLACEHOLDER: Replace with actual API call
  console.log('API: createInventoryItem called with:', item);
  return { ...item, id: Date.now().toString() };
}

export async function updateInventoryItem(id: string, item: Partial<InventoryItem>): Promise<InventoryItem> {
  // PLACEHOLDER: Replace with actual API call
  console.log('API: updateInventoryItem called with:', id, item);
  return { id, ...item } as InventoryItem;
}

export async function deleteInventoryItem(id: string): Promise<void> {
  // PLACEHOLDER: Replace with actual API call
  console.log('API: deleteInventoryItem called with:', id);
}

// ============================================
// ROOMS API
// ============================================

export async function getRooms(): Promise<Room[]> {
  // PLACEHOLDER: Replace with actual API call
  console.log('API: getRooms called');
  
  return [
    { id: '1', name: 'Conference Room A', capacity: 12, floor: 'Floor 1', amenities: ['Projector', 'Whiteboard', 'Video Call'], status: 'available' },
    { id: '2', name: 'Meeting Room B', capacity: 6, floor: 'Floor 1', amenities: ['TV Screen', 'Whiteboard'], status: 'occupied' },
    { id: '3', name: 'Board Room', capacity: 20, floor: 'Floor 3', amenities: ['Projector', 'Video Call', 'Sound System'], status: 'available' },
    { id: '4', name: 'Training Room', capacity: 30, floor: 'Floor 2', amenities: ['Projector', 'Computers', 'Whiteboard'], status: 'maintenance' },
    { id: '5', name: 'Huddle Space 1', capacity: 4, floor: 'Floor 1', amenities: ['TV Screen'], status: 'available' },
  ];
}

export async function createRoom(room: Omit<Room, 'id'>): Promise<Room> {
  // PLACEHOLDER: Replace with actual API call
  console.log('API: createRoom called with:', room);
  return { ...room, id: Date.now().toString() };
}

export async function updateRoom(id: string, room: Partial<Room>): Promise<Room> {
  // PLACEHOLDER: Replace with actual API call
  console.log('API: updateRoom called with:', id, room);
  return { id, ...room } as Room;
}

export async function deleteRoom(id: string): Promise<void> {
  // PLACEHOLDER: Replace with actual API call
  console.log('API: deleteRoom called with:', id);
}

// ============================================
// BOOKINGS API
// ============================================

export async function getBookings(): Promise<Booking[]> {
  // PLACEHOLDER: Replace with actual API call
  console.log('API: getBookings called');
  
  return [
    { id: '1', resourceType: 'room', resourceId: '1', resourceName: 'Conference Room A', bookedBy: 'John Smith', startTime: '2024-01-15T09:00', endTime: '2024-01-15T10:00', purpose: 'Team Meeting', status: 'confirmed' },
    { id: '2', resourceType: 'equipment', resourceId: '4', resourceName: 'Projector Epson', bookedBy: 'Sarah Johnson', startTime: '2024-01-15T14:00', endTime: '2024-01-15T16:00', purpose: 'Presentation', status: 'confirmed' },
    { id: '3', resourceType: 'room', resourceId: '3', resourceName: 'Board Room', bookedBy: 'Mike Brown', startTime: '2024-01-16T11:00', endTime: '2024-01-16T12:30', purpose: 'Client Call', status: 'pending' },
  ];
}

export async function createBooking(booking: Omit<Booking, 'id'>): Promise<Booking> {
  // PLACEHOLDER: Replace with actual API call
  console.log('API: createBooking called with:', booking);
  return { ...booking, id: Date.now().toString() };
}

export async function updateBooking(id: string, booking: Partial<Booking>): Promise<Booking> {
  // PLACEHOLDER: Replace with actual API call
  console.log('API: updateBooking called with:', id, booking);
  return { id, ...booking } as Booking;
}

export async function deleteBooking(id: string): Promise<void> {
  // PLACEHOLDER: Replace with actual API call
  console.log('API: deleteBooking called with:', id);
}
