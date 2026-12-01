import { Component, OnInit, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="font-family: Arial; padding: 20px; direction: rtl;">
      <h1>قائمة مهام DevOps</h1>
      <p *ngIf="error" style="color: red;">{{ error }}</p>
      <ul>
        <li *ngFor="let task of tasks">
          <strong>{{ task.title }}</strong> - 
          <span>{{ task.completed ? 'مكتملة ✅' : 'قيد التنفيذ ⏳' }}</span>
        </li>
      </ul>
    </div>
  `
})
export class AppComponent implements OnInit {
  private http = inject(HttpClient);
  tasks: any[] = [];
  error = '';

  ngOnInit() {
    // لاحظ أننا نستخدم مساراً نسبياً /api/tasks ليعمل بسلاسة خلف Nginx في Docker
    this.http.get<any[]>('/api/tasks').subscribe({
      next: (data) => this.tasks = data,
      error: (err) => this.error = 'تعذر الاتصال بالخادم (Backend)'
    });
  }
}
