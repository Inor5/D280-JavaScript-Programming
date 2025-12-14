import { Routes } from '@angular/router';
import { MapComponent } from './map/map/map.component';
import { HomeComponent } from './home/home.component';

export const routes: Routes = [
	{ path: '', component: HomeComponent },
	{ path: 'map', component: MapComponent },
	{ path: '**', redirectTo: '' },
];
