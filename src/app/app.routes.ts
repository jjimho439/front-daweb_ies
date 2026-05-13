import { Routes } from '@angular/router';
import { EntityViewComponent } from './components/entity-view/entity-view.component';
import { EntityDetailComponent } from './components/entity-detail/entity-detail.component';

export const routes: Routes = [
  { path: '', redirectTo: 'alumnos', pathMatch: 'full' },
  { path: ':entity', component: EntityViewComponent },
  { path: ':entity/:id', component: EntityDetailComponent }
];
