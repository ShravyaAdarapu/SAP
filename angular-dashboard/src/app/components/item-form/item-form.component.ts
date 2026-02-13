import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DashboardService } from '../../services/dashboard.service';

@Component({
  selector: 'app-item-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './item-form.component.html',
  styleUrl: './item-form.component.scss',
})
export class ItemFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private dashboard = inject(DashboardService);

  isEdit = false;
  itemId: string | null = null;

  form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(2)]],
    description: [''],
    category: ['', Validators.required],
    status: ['active' as 'active' | 'pending' | 'completed', Validators.required],
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id && id !== 'new') {
      this.isEdit = true;
      this.itemId = id;
      const item = this.dashboard.getById(id);
      if (item) {
        this.form.patchValue({
          title: item.title,
          description: item.description,
          category: item.category,
          status: item.status,
        });
      }
    }
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    const value = this.form.getRawValue();
    if (this.isEdit && this.itemId) {
      this.dashboard.update(this.itemId, value);
      this.router.navigate(['/items']);
    } else {
      this.dashboard.create(value);
      this.router.navigate(['/items']);
    }
  }
}
