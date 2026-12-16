import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { BoxService } from '../box.service';
import { StreetBox } from '../street-box.model';

@Component({
  selector: 'app-delete-modal',
  imports: [],
  templateUrl: './delete-modal.html',
})
export class DeleteModal {
  private service = inject(BoxService);
  private dialogRef = inject(MatDialogRef<DeleteModal>);
  private box = inject<StreetBox>(MAT_DIALOG_DATA);

  readonly record = this.box;
  submitting = false;
  message = '';

  confirm(): void {
    this.submitting = true;
    this.service.remove(this.box.longitude).subscribe({
      next: () => {
        this.submitting = false;
        this.dialogRef.close(true);
      },
      error: (err: Error) => {
        this.submitting = false;
        this.message = err?.message || 'Unable to delete the record.';
      },
    });
  }

  close(): void {
    this.dialogRef.close(false);
  }
}