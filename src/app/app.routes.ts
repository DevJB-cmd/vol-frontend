import { Routes } from '@angular/router';
import {Dashbord} from './pages/dashbord/dashbord';
import {ListAvion} from './pages/avion/list-avion/list-avion';
import {ListAeroport} from './pages/aeroport/list-aeroport/list-aeroport';
import {ListVol} from './pages/vol/list-vol/list-vol';
import {CreateAvion} from './pages/avion/create-avion/create-avion';
import {CreateAeroport} from './pages/aeroport/create-aeroport/create-aeroport';
import {EditAeroport} from './pages/aeroport/edit-aeroport/edit-aeroport';

export const routes: Routes = [
  {path:"",component:Dashbord},
  {path:"list-avions",component:ListAvion},
  {path:"create-avion",component:CreateAvion},
  {path:"list-aeroports",component:ListAeroport},
  {path:"list-vols",component:ListVol},
  {path:"create-aeroport",component:CreateAeroport},
  {path:"edit-aeroport/:id",component:EditAeroport},

];
