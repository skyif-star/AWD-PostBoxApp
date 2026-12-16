import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { BoxService } from '../box.service';
import { DISTRICTS, REGIONS, findDistrict, findRegion } from '../region-data';

const TIME_PATTERN = /^([01][0-9]|2[0-3]):[0-5][0-9]$/;
const NUMBER_PATTERN = /^-?\d+(\.\d+)?$/;

@Component({
  selector: 'app-create-modal',
  imports: [ReactiveFormsModule],
  templateUrl: './create-modal.html',
})
export class CreateModal {
  private fb = inject(FormBuilder);
  private service = inject(BoxService);
  private dialogRef = inject(MatDialogRef<CreateModal>);

  readonly districts = DISTRICTS;
  readonly regions = REGIONS;

  submitting = false;
  message = '';

  readonly form = this.fb.group({
    boxNo: ['', Validators.required],
    locationEN: ['', Validators.required],
    locationTC: [''],
    locationSC: [''],
    districtEN: ['', Validators.required],
    regionEN: ['HONG KONG', Validators.required],
    weekdayCollectionTime: ['', [Validators.required, Validators.pattern(TIME_PATTERN)]],
    saturdayCollectionTime: [''],
    latitude: ['', [Validators.required, Validators.pattern(NUMBER_PATTERN)]],
    longitude: ['', [Validators.required, Validators.pattern(NUMBER_PATTERN)]],
  });

  errorOf(name: string): string {
    const c: any = (this.form.controls as any)[name];
    if (!c || !c.touched || !c.invalid) {
      return '';
    }
    if (c.hasError('required')) {
      return 'This field is required';
    }
    if (c.hasError('pattern')) {
      return 'Invalid format';
    }
    return 'Invalid value';
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.message = 'Please complete the required fields.';
      return;
    }

    const v = this.form.getRawValue();
    const district = findDistrict(v.districtEN ?? '');
    const region = findRegion(v.regionEN ?? '');

    const payload = {
      boxNo: v.boxNo ?? '',
      locationEN: v.locationEN ?? '',
      locationTC: v.locationTC || (v.locationEN ?? ''),
      locationSC: v.locationSC || v.locationTC || (v.locationEN ?? ''),
      districtEN: v.districtEN ?? '',
      districtTC: district.tc,
      districtSC: district.sc,
      regionEN: v.regionEN ?? '',
      regionTC: region.tc,
      regionSC: region.sc,
      weekdayCollectionTime: v.weekdayCollectionTime ?? '',
      saturdayCollectionTime: v.saturdayCollectionTime ?? '',
      latitude: v.latitude ?? '',
      longitude: v.longitude ?? '',
    };

    this.submitting = true;
    this.service.create(payload).subscribe({
      next: () => {
        this.submitting = false;
        this.dialogRef.close(true);
      },
      error: (err: Error) => {
        this.submitting = false;
        this.message = err?.message || 'Unable to create the record.';
      },
    });
  }

  close(): void {
    this.dialogRef.close(false);
  }
}