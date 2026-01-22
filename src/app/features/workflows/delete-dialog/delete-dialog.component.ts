import { Component } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { TranslateModule } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-delete-dialog',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  template: `
    <h2>{{ 'WORKFLOWS.DELETE_CONFIRM' | translate }}</h2>
    <div>
      <button (click)="confirm()">{{ 'COMMON.YES' | translate }}</button>
      <button (click)="close()">{{ 'COMMON.NO' | translate }}</button>
    </div>
  `
})
export class DeleteDialogComponent {
  constructor(private dialogRef: MatDialogRef<DeleteDialogComponent>) {}

  confirm() { this.dialogRef.close(true); }
  close() { this.dialogRef.close(false); }
}
