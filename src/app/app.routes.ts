import { Routes } from '@angular/router';
import { PostsDashboardPageComponent } from './features/posts/pages/posts-dashboard-page.component';

export const routes: Routes = [
  {
    path: '',
    component: PostsDashboardPageComponent,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
