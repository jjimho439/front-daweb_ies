import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { DataTableComponent } from '../data-table/data-table.component';

@Component({
  selector: 'app-entity-view',
  standalone: true,
  imports: [CommonModule, DataTableComponent],
  templateUrl: './entity-view.component.html',
  styleUrls: ['./entity-view.component.css']
})
export class EntityViewComponent implements OnChanges {
  @Input() entity!: string;

  currentData: any[] = [];
  currentColumns: string[] = [];

  constructor(private apiService: ApiService, private router: Router) {}

  ngOnChanges(changes: SimpleChanges) {
    if (changes['entity'] && this.entity) {
      this.loadData(this.entity);
    }
  }

  loadData(tab: string) {
    switch(tab) {
      case 'alumnos':
        this.apiService.getAlumnos().subscribe(data => {
          this.currentData = data;
          this.currentColumns = ['id', 'nombre', 'apellidos', 'ipasen'];
        });
        break;
      case 'profesores':
        this.apiService.getProfesores().subscribe(data => {
          this.currentData = data;
          this.currentColumns = ['id', 'nombre', 'apellidos', 'especialidad'];
        });
        break;
      case 'asignaturas':
        this.apiService.getAsignaturas().subscribe(data => {
          this.currentData = data;
          this.currentColumns = ['id', 'nombre', 'horas', 'profesor'];
        });
        break;
      case 'matriculas':
        this.apiService.getMatriculas().subscribe(data => {
          this.currentData = data;
          this.currentColumns = ['idMat', 'curso', 'notaMedia', 'alumno', 'asignatura'];
        });
        break;
      case 'departamentos':
        if(this.apiService['getDepartamentos' as keyof ApiService]) {
           (this.apiService as any).getDepartamentos().subscribe((data: any) => {
             this.currentData = data;
             this.currentColumns = ['id', 'nombre', 'jefeDepartamento'];
           });
        }
        break;
    }
  }

  onRowSelected(item: any) {
    const id = item.id || item.idMat;
    if (id !== undefined) {
      this.router.navigate(['/', this.entity, id]);
    }
  }
}
