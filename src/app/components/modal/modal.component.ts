import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="modal-overlay" (click)="onClose()">
      <div class="modal-content glass animate-fade-in" (click)="$event.stopPropagation()">
        
        <div class="modal-header">
          <h2>Detalles del Registro</h2>
          <button class="close-btn" (click)="onClose()">&times;</button>
        </div>
        
        <div class="modal-body">
          <div class="detail-row" *ngFor="let key of getKeys()">
            <span class="detail-label">{{ key | titlecase }}:</span>
            <span class="detail-value">
              {{ isObject(data[key]) ? getObjectName(data[key]) : data[key] }}
            </span>
          </div>
        </div>
        
        <div class="modal-footer">
          <button class="btn-primary" (click)="onClose()">Cerrar</button>
        </div>

      </div>
    </div>
  `,
  styles: [`
    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background-color: rgba(0, 0, 0, 0.6);
      backdrop-filter: blur(4px);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 1000;
    }

    .modal-content {
      width: 100%;
      max-width: 500px;
      padding: 0;
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }

    .modal-header {
      padding: 1.5rem;
      border-bottom: 1px solid var(--glass-border);
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .modal-header h2 {
      font-size: 1.25rem;
      margin: 0;
      color: var(--text-primary);
    }

    .close-btn {
      background: transparent;
      color: var(--text-secondary);
      font-size: 1.5rem;
      line-height: 1;
      border-radius: 50%;
      width: 32px;
      height: 32px;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .close-btn:hover {
      background: rgba(255, 255, 255, 0.1);
      color: var(--text-primary);
    }

    .modal-body {
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .detail-row {
      display: flex;
      flex-direction: column;
      background: rgba(255, 255, 255, 0.03);
      padding: 1rem;
      border-radius: 8px;
    }

    .detail-label {
      font-size: 0.85rem;
      color: var(--text-secondary);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin-bottom: 0.25rem;
    }

    .detail-value {
      font-size: 1.1rem;
      color: var(--text-primary);
      font-weight: 500;
    }

    .modal-footer {
      padding: 1.5rem;
      border-top: 1px solid var(--glass-border);
      display: flex;
      justify-content: flex-end;
    }

    .btn-primary {
      background-color: var(--accent-primary);
      color: white;
      padding: 0.75rem 1.5rem;
      border-radius: 8px;
      font-weight: 600;
      transition: background-color 0.2s ease;
    }

    .btn-primary:hover {
      background-color: var(--accent-hover);
    }
  `]
})
export class ModalComponent {
  @Input() data: any;
  @Output() close = new EventEmitter<void>();

  onClose() {
    this.close.emit();
  }

  getKeys(): string[] {
    if (!this.data) return [];
    return Object.keys(this.data);
  }

  isObject(val: any): boolean {
    return val !== null && typeof val === 'object';
  }

  getObjectName(obj: any): string {
    if (obj.nombre && obj.apellidos) return `${obj.nombre} ${obj.apellidos}`;
    if (obj.nombre) return obj.nombre;
    if (obj.id) return `ID: ${obj.id}`;
    return 'Objeto Relacionado';
  }
}
