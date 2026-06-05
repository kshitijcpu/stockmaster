
export enum UserRole {
  ADMIN = 'ADMIN',
  STAFF = 'STAFF'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
}

export interface InventoryItem {
  id: string;
  ownerId: string;
  name: string;
  category: string;
  quantity: number;
  lowStockLevel: number;
  createdAt: string;
  updatedAt: string;
}

export interface DashboardStats {
  totalProducts: number;
  lowStockCount: number;
  outOfStockCount: number;
}

export interface StockLog {
  id: string;
  userId: string;
  userName: string;
  type: 'increase' | 'decrease' | 'creation' | 'deletion';
  changeAmount: number;
  newQuantity: number;
  timestamp: string;
  description?: string; // Added description for audit trail
}
