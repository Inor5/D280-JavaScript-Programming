import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Country, countryservice } from './country.service';

@Component({
  selector: 'app-map',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './map.component.html',
  styleUrls: ['./map.component.css'],
})

export class MapComponent {
  selectedCountry: Country | null = null;
  hoveredCountryCode: string | null = null;
  isInteractive = true;

  constructor(private countryService: countryservice) {}

  onSvgMouseOver(event: Event) {
    const target = event.target as SVGPathElement | null;
    if (!target || !target.id) return;

    const countryCode = target.id;
    if (!countryCode || countryCode === this.hoveredCountryCode) return;

    target.classList.add('hovered');
    this.hoveredCountryCode = countryCode;

    this.countryService.getCountryByCode(countryCode).subscribe({
      next: (data: Country) => (this.selectedCountry = data),
      error: () => (this.selectedCountry = null),
    });
  }
  

  onSvgMouseOut(event: Event) {
    const target = event.target as SVGPathElement | null;
    if (!target || !target.id) return;

    const countryCode = target.id;

    if (countryCode !== this.hoveredCountryCode) return;

    target.classList.remove('hovered');
    this.hoveredCountryCode = null;
    this.selectedCountry = null;
  }
  

}
