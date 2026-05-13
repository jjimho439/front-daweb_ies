import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-data-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './data-table.component.html',
  styleUrls: ['./data-table.component.css']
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
