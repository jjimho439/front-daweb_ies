import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-banner',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav class="banner glass">
      <div class="logo animate-fade-in">
        <h1>IES Alcores <span>Admin</span></h1>
      </div>
      <div class="nav-links">
        <button 
          *ngFor="let tab of tabs" 
          (click)="selectTab(tab)"
          [class.active]="activeTab === tab"
          class="nav-btn">
          {{ tab | titlecase }}
        </button>
      </div>
    </nav>
  `,
  styles: [`
    .banner {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem 2rem;
      margin-bottom: 2rem;
      position: sticky;
      top: 0;
      z-index: 100;
      border-radius: 0 0 16px 16px;
      border-top: none;
    }

    .logo h1 {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--text-primary);
      margin: 0;
    }

    .logo span {
      color: var(--accent-primary);
      font-weight: 300;
    }

    .nav-links {
      display: flex;
      gap: 1rem;
    }

    .nav-btn {
      background: transparent;
      color: var(--text-secondary);
      padding: 0.5rem 1rem;
      border-radius: 8px;
      font-weight: 500;
      font-size: 1rem;
      position: relative;
      overflow: hidden;
    }

    .nav-btn::before {
      content: '';
      position: absolute;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 0;
      height: 2px;
      background-color: var(--accent-primary);
      transition: width 0.3s ease;
    }

    .nav-btn:hover {
      color: var(--text-primary);
    }

    .nav-btn:hover::before {
      width: 100%;
    }

    .nav-btn.active {
      color: var(--text-primary);
      background: rgba(59, 130, 246, 0.1); /* light accent */
    }

    .nav-btn.active::before {
      width: 100%;
    }
  `]
})
export class BannerComponent {
  @Input() activeTab: string = 'alumnos';
  @Output() tabSelected = new EventEmitter<string>();

  tabs: string[] = ['alumnos', 'profesores', 'asignaturas', 'matriculas'];

  selectTab(tab: string) {
    this.tabSelected.emit(tab);
  }
}
