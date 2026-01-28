import {inject, Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import {Avion} from '../models/avion';
import {environment} from '../../../environnements/environment';
import {HttpClient} from '@angular/common/http';
const API_URL = environment.apiUrl + 'avions/';


@Injectable({
  providedIn: 'root',
})
export class AvionService {
  private http = inject(HttpClient);



  constructor() {}

  findAllAvions(): Observable<Array<Avion>> {
    return this.http.get<Array<Avion>>(API_URL+"findAll");
  }

  save(avion: Avion): Observable<Avion> {
    return this.http.post<Avion>(API_URL+"save" , avion);
  }

  findById(id: any): Observable<Avion> {
    return this.http.get<Avion>(API_URL  + id);
  }

  update(avion: Avion, id: number): Observable<Avion> {
    return this.http.put<Avion>(API_URL +"update/"+ id, avion);
  }
}
