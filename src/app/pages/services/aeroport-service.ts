import {inject, Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import {environment} from '../../../environnements/environment';
import {HttpClient} from '@angular/common/http';
import {Aeroport} from '../models/aeroport';
const API_URL = environment.apiUrl + 'aeroports/';


@Injectable({
  providedIn: 'root',
})
export class AeroportService {
  private http = inject(HttpClient);



  constructor() {}

  findAllAeroports(): Observable<Array<Aeroport>> {
    return this.http.get<Array<Aeroport>>(API_URL+"findAll");
  }

  save(aeroport: Aeroport): Observable<Aeroport> {
    return this.http.post<Aeroport>(API_URL+"save" , aeroport);
  }

  findById(id: any): Observable<Aeroport> {
    return this.http.get<Aeroport>(API_URL+"findById/"  + id);
  }

  update(aeroport: Aeroport, id: number): Observable<Aeroport> {
    return this.http.put<Aeroport>(API_URL +"update/"+ id, aeroport);
  }
}
