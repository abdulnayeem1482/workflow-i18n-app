import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-workflow-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule],
  template: `
    <div class="dialog-card" *ngIf="translate.currentLang">
      <h2>{{ data.isEdit ? ('WORKFLOWS.EDIT' | translate) : ('WORKFLOWS.ADD' | translate) }}</h2>

      <input
        [(ngModel)]="data.name"
        placeholder="{{ data.isEdit ? ('WORKFLOWS.EDIT_PROMPT' | translate) : ('WORKFLOWS.ADD_PROMPT' | translate) }}"
      />

      <div class="dialog-actions">
        <button (click)="save()">{{ 'COMMON.SAVE' | translate }}</button>
        <button (click)="close()">{{ 'COMMON.CANCEL' | translate }}</button>
      </div>
    </div>
  `
})
export class WorkflowDialogComponent implements OnInit {

  constructor(
    public dialogRef: MatDialogRef<WorkflowDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { name: string; isEdit: boolean },
    public translate: TranslateService
  ) {}

  ngOnInit() {
    // Ensure translation pipe picks up current language
    this.translate.use(this.translate.currentLang);
  }

  save() { this.dialogRef.close(this.data.name); }
  close() { this.dialogRef.close(); }
}
