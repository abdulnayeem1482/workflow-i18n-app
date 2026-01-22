import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';
import { SharedTranslateModule } from '../../shared/translate/translate.module';
import { WorkflowService } from '../../core/services/workflow.service';
import { Workflow } from '../../core/models/workflow.model';
import { WorkflowDialogComponent } from './workflow-dialog/workflow-dialog.component';
import { DeleteDialogComponent } from './delete-dialog/delete-dialog.component';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { FormsModule } from '@angular/forms';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';

@Component({
  selector: 'app-workflows',
  standalone: true,
  imports: [
    CommonModule,
    SharedTranslateModule,
    MatDialogModule,
    MatSnackBarModule,
    FormsModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule
  ],
  templateUrl: './workflows.component.html',
  styleUrls: ['./workflows.component.css']
})
export class WorkflowsComponent implements OnInit {

  workflowsDataSource = new MatTableDataSource<Workflow>();
  displayedColumns: string[] = ['name', 'status', 'actions'];

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private workflowService: WorkflowService,
    private translate: TranslateService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() { this.loadData(); }

  loadData() {
    const workflows = this.workflowService.getAll();
    this.workflowsDataSource.data = workflows;
    this.workflowsDataSource.paginator = this.paginator;
    this.workflowsDataSource.sort = this.sort;
  }

  add() {
    const dialogRef = this.dialog.open(WorkflowDialogComponent, {
      data: { name: '', isEdit: false }
    });

    dialogRef.afterClosed().subscribe((name: string) => {
      if (!name) return;
      this.workflowService.create({ id: Date.now(), name, status: 'New' });
      this.loadData();
      this.snackBar.open(this.translate.instant('WORKFLOWS.SUCCESS_ADD'), '', { duration: 2000 });
    });
  }

  edit(wf: Workflow) {
    const dialogRef = this.dialog.open(WorkflowDialogComponent, {
      data: { name: wf.name, isEdit: true }
    });

    dialogRef.afterClosed().subscribe((name: string) => {
      if (!name) return;
      this.workflowService.update({ ...wf, name });
      this.loadData();
      this.snackBar.open(this.translate.instant('WORKFLOWS.SUCCESS_EDIT'), '', { duration: 2000 });
    });
  }

  remove(id: number) {
    const dialogRef = this.dialog.open(DeleteDialogComponent);
    dialogRef.afterClosed().subscribe((confirmed: boolean) => {
      if (!confirmed) return;
      this.workflowService.delete(id);
      this.loadData();
      this.snackBar.open(this.translate.instant('WORKFLOWS.SUCCESS_DELETE'), '', { duration: 2000 });
    });
  }
}
