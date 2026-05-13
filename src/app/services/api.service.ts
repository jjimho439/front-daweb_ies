import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Alumno } from '../models/alumno.model';
import { Profesor } from '../models/profesor.model';
import { Asignatura } from '../models/asignatura.model';
import { Matricula } from '../models/matricula.model';

import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  // Alumnos
  getAlumnos(): Observable<Alumno[]> {
    return this.http.get<Alumno[]>(`${this.baseUrl}/alumno`);
  }

  // Profesores
  getProfesores(): Observable<Profesor[]> {
    return this.http.get<Profesor[]>(`${this.baseUrl}/profesor`);
  }

  // Asignaturas
  getAsignaturas(): Observable<Asignatura[]> {
    return this.http.get<Asignatura[]>(`${this.baseUrl}/asignatura`);
  }

  // Matriculas
  getMatriculas(): Observable<Matricula[]> {
    return this.http.get<Matricula[]>(`${this.baseUrl}/matricula`);
  }

  // Obtener entidad específica por ID
  getEntityById(entity: string, id: string | number): Observable<any> {
    let apiPath = '';
    switch(entity) {
      case 'alumnos': apiPath = 'alumno'; break;
      case 'profesores': apiPath = 'profesor'; break;
      case 'asignaturas': apiPath = 'asignatura'; break;
      case 'matriculas': apiPath = 'matricula'; break;
      case 'departamentos': apiPath = 'departamento'; break;
      default: apiPath = entity;
    }
    return this.http.get<any>(`${this.baseUrl}/${apiPath}/${id}`);
  }
}
