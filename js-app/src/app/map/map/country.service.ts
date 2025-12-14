import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Country {
  id: string;
  name: string;
  capital: string;
  region: string;
  income: string;
  longitude: number | null;
  latitude: number | null;
}

@Injectable({
  providedIn: 'root'
})
export class countryservice {

  constructor(private http: HttpClient) {}

  getCountryByCode(code: string): Observable<Country> {
    const iso2 = code;

    return this.http
      .get<any>(`https://api.worldbank.org/v2/country/${iso2}?format=json`)
      .pipe(
        map((response: any) => {
          const countryData = response?.[1]?.[0];

          return {
            id: countryData.id,
            name: countryData.name,
            capital: countryData.capitalCity || '',
            region: countryData.region?.value || '',
            income: countryData.incomeLevel?.value || '',
            longitude: parseFloat(countryData.longitude) || null,
            latitude: parseFloat(countryData.latitude) || null,
          } as Country;
        })
      );
  }
}