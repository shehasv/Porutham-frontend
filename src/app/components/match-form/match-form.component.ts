import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { AstrologyService } from '../../services/astrology.service';
import { OpenStreetMapProvider } from 'leaflet-geosearch';

export function ageValidator(minAge: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;
    const birthDate = new Date(control.value);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age < minAge ? { underage: true } : null;
  };
}

@Component({
  selector: 'app-match-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './match-form.component.html',
  styleUrls: ['./match-form.component.scss']
})
export class MatchFormComponent {
  @Output() matchCalculated = new EventEmitter<any>();
  form: FormGroup;
  loading = false;
  error = '';
  provider = new OpenStreetMapProvider();

  constructor(private fb: FormBuilder, private astroService: AstrologyService) {
    this.form = this.fb.group({
      brideName: ['', Validators.required],
      brideDob: ['', [Validators.required, ageValidator(18)]],
      bridePlace: ['', Validators.required],

      groomName: ['', Validators.required],
      groomDob: ['', [Validators.required, ageValidator(18)]],
      groomPlace: ['', Validators.required]
    });
  }

  async onSubmit() {
    if (this.form.invalid) return;
    
    this.loading = true;
    this.error = '';

    const v = this.form.value;

    try {
      // 1. Convert Places to Coordinates
      const brideResults = await this.provider.search({ query: v.bridePlace });
      const groomResults = await this.provider.search({ query: v.groomPlace });

      if (!brideResults.length || !groomResults.length) {
        throw new Error('Could not find corresponding coordinates for one or both places.');
      }

      const bridePlaceRef = brideResults[0];
      const groomPlaceRef = groomResults[0];

      // 2. Build Payload
      const payload = {
        bride: {
          name: v.brideName,
          dob: v.brideDob,
          place: { lat: bridePlaceRef.y, lng: bridePlaceRef.x }
        },
        groom: {
          name: v.groomName,
          dob: v.groomDob,
          place: { lat: groomPlaceRef.y, lng: groomPlaceRef.x }
        }
      };

      // 3. Send API Request
      this.astroService.calculateMatch(payload).subscribe({
        next: (res) => {
          this.loading = false;
          this.matchCalculated.emit(res);
        },
        error: (err) => {
          console.error(err);
          this.error = err.error?.error || 'Failed to calculate matching. Ensure backend is running.';
          this.loading = false;
        }
      });

    } catch (e: any) {
      console.error(e);
      this.error = e.message || 'Error occurred during location processing.';
      this.loading = false;
    }
  }
}
