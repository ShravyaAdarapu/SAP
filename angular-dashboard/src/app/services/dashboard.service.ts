import { Injectable } from '@angular/core';
import {
  DashboardItem,
  DashboardItemCreate,
  DashboardItemUpdate,
} from '../models/dashboard-item.model';

@Injectable({ providedIn: 'root' })
export class DashboardService {
  private items: DashboardItem[] = [
    {
      id: '1',
      title: 'Welcome item',
      description: 'First item in your dashboard',
      category: 'General',
      status: 'active',
      createdAt: new Date(),
    },
  ];
  private idCounter = 2;

  getAll(): DashboardItem[] {
    return [...this.items];
  }

  getById(id: string): DashboardItem | undefined {
    return this.items.find((i) => i.id === id);
  }

  create(data: DashboardItemCreate): DashboardItem {
    const item: DashboardItem = {
      ...data,
      id: String(this.idCounter++),
      createdAt: new Date(),
    };
    this.items.push(item);
    return item;
  }

  update(id: string, data: DashboardItemUpdate): DashboardItem | undefined {
    const index = this.items.findIndex((i) => i.id === id);
    if (index === -1) return undefined;
    this.items[index] = { ...this.items[index], ...data };
    return this.items[index];
  }

  delete(id: string): boolean {
    const index = this.items.findIndex((i) => i.id === id);
    if (index === -1) return false;
    this.items.splice(index, 1);
    return true;
  }
}
