import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { BoxService } from '../box.service';
import { DISTRICTS, REGIONS, findDistrict, findRegion } from '../region-data';
import { StreetBox } from '../street-box.model';

const TIME_PATTERN = /^([01][0-9]|2[0-3]):[0-5][0-9]$/;
const NUMBER_PATTERN = /^-?\d+(\.\d+)?$/;

@Component({
  selector: 'app-edit-modal',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-modal.html',
})
export class EditModal {
  private fb = inject(FormBuilder);
  private service = inject(BoxService);
  private dialogRef = inject(MatDialogRef<EditModal>);
  private box = inject<StreetBox>(MAT_DIALOG_DATA);

  readonly districts = DISTRICTS;
  readonly regions = REGIONS;

  submitting = false;
  message = '';

  readonly form = this.fb.group({
    boxNo: [this.box.boxNo, Validators.required],
    locationEN: [this.box.locationEN, Validators.required],
    locationTC: [this.box.locationTC ?? ''],
    locationSC: [this.box.locationSC ?? ''],
    districtEN: [this.box.districtEN, Validators.required],
    regionEN: [this.box.regionEN, Validators.required],
    weekdayCollectionTime: [
      this.box.weekdayCollectionTime ?? '',
      [Validators.required, Validators.pattern(TIME_PATTERN)],
    ],
    saturdayCollectionTime: [this.box.saturdayCollectionTime ?? ''],
    latitude: [this.box.latitude ?? '', [Validators.required, Validators.pattern(NUMBER_PATTERN)]],
    longitude: [this.box.longitude ?? '', [Validators.required, Validators.pattern(NUMBER_PATTERN)]],
  });

  /** Snapshot of the record as loaded, used to send only the changed fields. */
  private readonly original = this.buildPayload(this.form.getRawValue());

  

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

  private buildPayload(v: Record<string, any>): Omit<StreetBox, 'id'> {
    const district = findDistrict(v['districtEN'] ?? '');
    const region = findRegion(v['regionEN'] ?? '');
    return {
      boxNo: v['boxNo'] ?? '',
      locationEN: v['locationEN'] ?? '',
      locationTC: v['locationTC'] ?? '',
      locationSC: v['locationSC'] ?? '',
      districtEN: v['districtEN'] ?? '',
      districtTC: district.tc,
      districtSC: district.sc,
      regionEN: v['regionEN'] ?? '',
      regionTC: region.tc,
      regionSC: region.sc,
      weekdayCollectionTime: v['weekdayCollectionTime'] ?? '',
      saturdayCollectionTime: v['saturdayCollectionTime'] ?? '',
      latitude: v['latitude'] ?? '',
      longitude: v['longitude'] ?? '',
    };
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.message = 'Please complete the required fields.';
      return;
    }

    const current = this.buildPayload(this.form.getRawValue());
    const patch: Partial<Omit<StreetBox, 'id'>> = {};
    (Object.keys(current) as Array<keyof typeof current>).forEach((key) => {
      if (current[key] !== this.original[key]) {
        patch[key] = current[key];
      }
    });

    if (Object.keys(patch).length === 0) {
      this.message = 'No changes to save.';
      return;
    }

    this.submitting = true;
    this.service.update(this.box.id, patch).subscribe({
      next: () => {
        this.submitting = false;
        this.dialogRef.close(true);
      },
      error: (err: Error) => {
        this.submitting = false;
        this.message = err?.message || 'Unable to update the record.';
      },
    });
  }

  close(): void {
    this.dialogRef.close(false);
  }
}