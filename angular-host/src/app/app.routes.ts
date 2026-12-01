import { Routes, UrlSegment } from '@angular/router';
import { AboutComponent } from './pages/about';
import { HomeComponent } from './pages/home';
import { ReactHostComponent } from './react-host';

// Matches /react and anything below it (/react/profile, ...), so React Router owns the sub-path.
export function reactMatcher(segments: UrlSegment[]) {
  return segments.length > 0 && segments[0].path === 'react' ? { consumed: segments } : null;
}

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  { path: 'home', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { matcher: reactMatcher, component: ReactHostComponent },
  { path: '**', redirectTo: 'home' },
];
