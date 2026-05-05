import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Alumno } from '../models/alumno.model';
import { Profesor } from '../models/profesor.model';
import { Asignatura } from '../models/asignatura.model';
import { Matricula } from '../models/matricula.model';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private baseUrl = '/api';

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
}
