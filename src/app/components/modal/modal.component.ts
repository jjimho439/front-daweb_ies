import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.css']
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
