import { Routes } from '@angular/router';
import {Dashbord} from './pages/dashbord/dashbord';
import {ListAvion} from './pages/avion/list-avion/list-avion';
import {ListAeroport} from './pages/aeroport/list-aeroport/list-aeroport';
import {ListVol} from './pages/vol/list-vol/list-vol';

export const routes: Routes = [
  {path:"",component:Dashbord},
  {path:"list-avions",component:ListAvion},
  {path:"list-aeroports",component:ListAeroport},
  {path:"list-vols",component:ListVol},
];
