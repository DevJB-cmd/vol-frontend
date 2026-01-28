import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Avion} from '../models/avion';
import {Vol} from '../models/vol';
import {environment} from '../../../environnements/environment';
const API_URL = environment.apiUrl + 'vols/';
@Injectable({
  providedIn: 'root',
})
export class VolService {
  private http = inject(HttpClient);



  constructor() {}

  findAllVols(): Observable<Array<Vol>> {
    return this.http.get<Array<Vol>>(API_URL+"findAll");
  }

  save(vol: Vol): Observable<Vol> {
    return this.http.post<Vol>(API_URL+"save" , vol);
  }

  findById(id: any): Observable<Vol> {
    return this.http.get<Vol>(API_URL  + id);
  }

  update(vol: Vol, id: number): Observable<Vol> {
    return this.http.put<Vol>(API_URL +"update/"+ id, vol);
  }
}
