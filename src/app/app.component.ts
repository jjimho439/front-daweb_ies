import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from './services/api.service';
import { BannerComponent } from './components/banner/banner.component';
import { DataTableComponent } from './components/data-table/data-table.component';
import { ModalComponent } from './components/modal/modal.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, BannerComponent, DataTableComponent, ModalComponent],
  template: `
    <app-banner 
      [activeTab]="activeTab" 
      (tabSelected)="onTabSelected($event)">
    </app-banner>

    <main class="main-content">
      <div class="table-header animate-fade-in">
        <h2>Gestión de {{ activeTab | titlecase }}</h2>
        <p>Listado completo de {{ activeTab }} registrados en el sistema.</p>
      </div>

      <app-data-table 
        [data]="currentData" 
        [columns]="currentColumns"
        (rowSelected)="onRowSelected($event)">
      </app-data-table>
    </main>

    <app-modal 
      *ngIf="isModalOpen" 
      [data]="selectedItem" 
      (close)="closeModal()">
    </app-modal>
  `,
  styles: [`
    .main-content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem 2rem 2rem;
    }

    .table-header {
      margin-bottom: 2rem;
    }

    .table-header h2 {
      font-size: 2rem;
      font-weight: 700;
      color: var(--text-primary);
      margin-bottom: 0.5rem;
    }

    .table-header p {
      color: var(--text-secondary);
      font-size: 1.1rem;
    }
  `]
})
export class AppComponent implements OnInit {
  activeTab: string = 'alumnos';
  currentData: any[] = [];
  currentColumns: string[] = [];
  
  selectedItem: any = null;
  isModalOpen: boolean = false;

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.loadData('alumnos');
  }

  onTabSelected(tab: string) {
    this.activeTab = tab;
    this.loadData(tab);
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
    }
  }

  onRowSelected(item: any) {
    this.selectedItem = item;
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
    this.selectedItem = null;
  }
}
