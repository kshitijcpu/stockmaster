
import { User, InventoryItem, UserRole, StockLog } from '../types';

const STORAGE_KEYS = {
  users: 'sm_users',
  items: 'sm_items',
  logs: 'sm_logs',
  session: 'sm_session'
};

const INITIAL_USERS: User[] = [
  { id: '1', name: 'Admin User', email: 'admin@example.com', role: UserRole.ADMIN, avatar: '/icons/avatar.svg' },
  { id: '2', name: 'Staff Member', email: 'staff@example.com', role: UserRole.STAFF, avatar: '/icons/avatar.svg' }
];

const INITIAL_ITEMS: InventoryItem[] = [
  { id: 'fire-0', ownerId: '1', name: 'Water Type Extinguisher', category: 'Portable Extinguishers', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-1', ownerId: '1', name: 'CO2 (Carbon Dioxide) Extinguisher', category: 'Portable Extinguishers', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-2', ownerId: '1', name: 'ABC Dry Chemical Powder (DCP)', category: 'Portable Extinguishers', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-3', ownerId: '1', name: 'BC Dry Chemical Powder', category: 'Portable Extinguishers', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-4', ownerId: '1', name: 'Foam (AFFF) Extinguisher', category: 'Portable Extinguishers', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-5', ownerId: '1', name: 'Clean Agent (FM-200) Extinguisher', category: 'Portable Extinguishers', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-6', ownerId: '1', name: 'Wet Chemical Extinguisher', category: 'Portable Extinguishers', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-7', ownerId: '1', name: 'DCP Wheeled Extinguisher', category: 'Portable Extinguishers', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-8', ownerId: '1', name: 'CO2 Wheeled Extinguisher', category: 'Portable Extinguishers', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-9', ownerId: '1', name: 'Fire Hose Pipe (Canvas)', category: 'Fire Hose & Accessories', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-10', ownerId: '1', name: 'Hose Reel Drum', category: 'Fire Hose & Accessories', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-11', ownerId: '1', name: 'Landing Valve (Single)', category: 'Fire Hose & Accessories', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-12', ownerId: '1', name: 'Branch Pipe Nozzle', category: 'Fire Hose & Accessories', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-13', ownerId: '1', name: 'Hose Cabinet Box', category: 'Fire Hose & Accessories', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-14', ownerId: '1', name: 'Smoke Detector', category: 'Fire Detection & Alarm', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-15', ownerId: '1', name: 'Heat Detector', category: 'Fire Detection & Alarm', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-16', ownerId: '1', name: 'Flame Detector', category: 'Fire Detection & Alarm', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-17', ownerId: '1', name: 'Manual Call Point (MCP)', category: 'Fire Detection & Alarm', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-18', ownerId: '1', name: 'Fire Alarm Control Panel', category: 'Fire Detection & Alarm', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-19', ownerId: '1', name: 'Sprinkler Head (Pendant)', category: 'Fire Sprinkler System', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-20', ownerId: '1', name: 'Sprinkler Head (Upright)', category: 'Fire Sprinkler System', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-21', ownerId: '1', name: 'Flow Switch', category: 'Fire Sprinkler System', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-22', ownerId: '1', name: 'Alarm Valve', category: 'Fire Sprinkler System', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-23', ownerId: '1', name: 'Fire Hydrant Valve', category: 'Fire Hydrant System', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-24', ownerId: '1', name: 'Pillar Hydrant', category: 'Fire Hydrant System', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-25', ownerId: '1', name: 'Monitor Nozzle', category: 'Fire Hydrant System', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-26', ownerId: '1', name: 'Fire Brigade Inlet', category: 'Fire Hydrant System', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-27', ownerId: '1', name: 'Main Fire Pump (Electric)', category: 'Fire Pumps & Equipment', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-28', ownerId: '1', name: 'Jockey Pump', category: 'Fire Pumps & Equipment', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-29', ownerId: '1', name: 'Diesel Engine Pump', category: 'Fire Pumps & Equipment', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-30', ownerId: '1', name: 'FM-200 Suppression System', category: 'Fire Suppression Systems', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-31', ownerId: '1', name: 'Novec 1230 System', category: 'Fire Suppression Systems', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-32', ownerId: '1', name: 'CO2 Flooding System', category: 'Fire Suppression Systems', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-33', ownerId: '1', name: 'Fire Helmet', category: 'Personal Protective Equipment', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-34', ownerId: '1', name: 'Fire Proximity Suit', category: 'Personal Protective Equipment', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-35', ownerId: '1', name: 'Breathing Apparatus (SCBA)', category: 'Personal Protective Equipment', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-36', ownerId: '1', name: 'Fire Gloves & Boots', category: 'Personal Protective Equipment', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-37', ownerId: '1', name: 'Fire Rated Door', category: 'Passive Fire Protection', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-38', ownerId: '1', name: 'Fire Curtain', category: 'Passive Fire Protection', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-39', ownerId: '1', name: 'Fire Stop Sealant', category: 'Passive Fire Protection', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-40', ownerId: '1', name: 'Fire Bucket (Sand)', category: 'Fire Safety Accessories', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-41', ownerId: '1', name: 'Fire Blanket', category: 'Fire Safety Accessories', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-42', ownerId: '1', name: 'Emergency Exit Sign (Glow)', category: 'Fire Safety Accessories', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-43', ownerId: '1', name: 'Evacuation Chair', category: 'Fire Safety Accessories', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-44', ownerId: '1', name: 'Foam Pourer', category: 'Industrial & Special Equipment', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-45', ownerId: '1', name: 'Thermal Imaging Camera', category: 'Industrial & Special Equipment', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'fire-46', ownerId: '1', name: 'Gas Leak Detector', category: 'Industrial & Special Equipment', quantity: 500, lowStockLevel: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
];

const INITIAL_LOGS: StockLog[] = [];
let initialized = false;

const parseJson = <T>(key: string, fallback: T): T => {
  const stored = localStorage.getItem(key);
  if (!stored) return fallback;
  try {
    return JSON.parse(stored) as T;
  } catch {
    localStorage.removeItem(key);
    return fallback;
  }
};

const saveJson = <T>(key: string, value: T) => {
  localStorage.setItem(key, JSON.stringify(value));
};

const seedDefaults = () => {
  if (!localStorage.getItem(STORAGE_KEYS.users)) {
    saveJson(STORAGE_KEYS.users, INITIAL_USERS);
  }

  if (!localStorage.getItem(STORAGE_KEYS.items)) {
    saveJson(STORAGE_KEYS.items, INITIAL_ITEMS);
  }

  if (!localStorage.getItem(STORAGE_KEYS.logs)) {
    saveJson(STORAGE_KEYS.logs, INITIAL_LOGS);
  }
};

export const storage = {
  init: async (): Promise<void> => {
    if (initialized) return;
    seedDefaults();
    initialized = true;
  },

  getUsers: async (): Promise<User[]> => {
    return parseJson<User[]>(STORAGE_KEYS.users, INITIAL_USERS);
  },

  setUsers: async (users: User[]) => {
    saveJson(STORAGE_KEYS.users, users);
  },

  getInventory: async (userId: string, role: UserRole): Promise<InventoryItem[]> => {
    const items = parseJson<InventoryItem[]>(STORAGE_KEYS.items, INITIAL_ITEMS);
    return role === UserRole.ADMIN ? items : items.filter(item => item.ownerId === userId);
  },

  setInventory: async (items: InventoryItem[]) => {
    saveJson(STORAGE_KEYS.items, items);
  },

  getSession: async (): Promise<User | null> => {
    return parseJson<User | null>(STORAGE_KEYS.session, null);
  },

  setSession: async (user: User | null) => {
    if (user) {
      saveJson(STORAGE_KEYS.session, user);
    } else {
      localStorage.removeItem(STORAGE_KEYS.session);
    }
  },

  getLogs: async (userId: string, role: UserRole): Promise<StockLog[]> => {
    const logs = parseJson<StockLog[]>(STORAGE_KEYS.logs, INITIAL_LOGS);
    const sortedLogs = [...logs].sort((a, b) => b.timestamp.localeCompare(a.timestamp));
    return role === UserRole.ADMIN ? sortedLogs : sortedLogs.filter(log => log.userId === userId);
  },

  setLogs: async (logs: StockLog[]) => {
    saveJson(STORAGE_KEYS.logs, logs);
  }
};
