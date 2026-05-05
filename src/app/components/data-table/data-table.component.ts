import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-data-table',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="table-container glass animate-fade-in" *ngIf="data.length > 0; else noData">
      <table class="data-table">
        <thead>
          <tr>
            <th *ngFor="let col of columns">{{ col | titlecase }}</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let row of data" (click)="onRowClick(row)">
            <td *ngFor="let col of columns">
              <!-- Render nested objects like Profesor in Asignatura -->
              {{ isObject(row[col]) ? getObjectName(row[col]) : row[col] }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    
    <ng-template #noData>
      <div class="no-data glass animate-fade-in">
        <p>No hay datos disponibles para mostrar.</p>
      </div>
    </ng-template>
  `,
  styles: [`
    .table-container {
      width: 100%;
      overflow-x: auto;
      border-radius: 12px;
      margin-top: 1rem;
    }

    .data-table {
      width: 100%;
      border-collapse: collapse;
      text-align: left;
    }

    th, td {
      padding: 1rem 1.5rem;
      border-bottom: 1px solid var(--glass-border);
    }

    th {
      background-color: rgba(255, 255, 255, 0.05);
      color: var(--text-secondary);
      font-weight: 600;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      font-size: 0.85rem;
    }

    tr {
      transition: background-color 0.2s ease, transform 0.2s ease;
      cursor: pointer;
    }

    tr:hover {
      background-color: rgba(255, 255, 255, 0.08);
      transform: translateY(-2px);
    }

    td {
      color: var(--text-primary);
    }

    .no-data {
      padding: 3rem;
      text-align: center;
      color: var(--text-secondary);
    }
  `]
})
export class DataTableComponent {
  @Input() data: any[] = [];
  @Input() columns: string[] = [];
  @Output() rowSelected = new EventEmitter<any>();

  onRowClick(row: any) {
    this.rowSelected.emit(row);
  }

  isObject(val: any): boolean {
    return val !== null && typeof val === 'object';
  }

  getObjectName(obj: any): string {
    // Attempt to extract a meaningful name from a nested object
    if (obj.nombre && obj.apellidos) return `${obj.nombre} ${obj.apellidos}`;
    if (obj.nombre) return obj.nombre;
    if (obj.id) return `ID: ${obj.id}`;
    return 'Object';
  }
}
