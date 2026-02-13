import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DashboardService } from '../../services/dashboard.service';

@Component({
  selector: 'app-dashboard-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard-home.component.html',
  styleUrl: './dashboard-home.component.scss',
})
export class DashboardHomeComponent {
  constructor(private dashboard: DashboardService) {}

  get totalItems(): number {
    return this.dashboard.getAll().length;
  }

  get activeCount(): number {
    return this.dashboard.getAll().filter((i) => i.status === 'active').length;
  }

  get completedCount(): number {
    return this.dashboard.getAll().filter((i) => i.status === 'completed').length;
  }
}
