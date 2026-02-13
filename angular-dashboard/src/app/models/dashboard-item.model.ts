export interface DashboardItem {
  id: string;
  title: string;
  description: string;
  category: string;
  status: 'active' | 'pending' | 'completed';
  createdAt: Date;
}

export type DashboardItemCreate = Omit<DashboardItem, 'id' | 'createdAt'>;
export type DashboardItemUpdate = Partial<DashboardItemCreate>;
