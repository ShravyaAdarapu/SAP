import { Component, OnInit } from '@angular/core';
import { DatePipe, NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DashboardItem } from '../../models/dashboard-item.model';
import { DashboardService } from '../../services/dashboard.service';

@Component({
  selector: 'app-item-list',
  standalone: true,
  imports: [DatePipe, NgClass, RouterLink],
  templateUrl: './item-list.component.html',
  styleUrl: './item-list.component.scss',
})
export class ItemListComponent implements OnInit {
  items: DashboardItem[] = [];

  constructor(private dashboard: DashboardService) {}

  ngOnInit(): void {
    this.loadItems();
  }

  loadItems(): void {
    this.items = this.dashboard.getAll();
  }

  deleteItem(id: string, event: Event): void {
    event.preventDefault();
    if (confirm('Are you sure you want to delete this item?')) {
      this.dashboard.delete(id);
      this.loadItems();
    }
  }

  getStatusClass(status: string): string {
    return `status-${status}`;
  }
}
