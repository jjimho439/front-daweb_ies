import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-entity-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './entity-detail.component.html',
  styleUrls: ['./entity-detail.component.css']
})
export class EntityDetailComponent implements OnChanges {
  @Input() entity!: string;
  @Input() id!: string;

  data: any = null;
  loading: boolean = true;
  error: boolean = false;

  constructor(private apiService: ApiService) {}

  ngOnChanges(changes: SimpleChanges): void {
    if ((changes['entity'] || changes['id']) && this.entity && this.id) {
      this.loadDetail();
    }
  }

  loadDetail() {
    this.loading = true;
    this.error = false;
    this.apiService.getEntityById(this.entity, this.id).subscribe({
      next: (res) => {
        this.data = res;
        this.loading = false;
      },
      error: () => {
        this.error = true;
        this.loading = false;
      }
    });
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
