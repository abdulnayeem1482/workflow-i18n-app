import { Injectable } from '@angular/core';
import { Workflow } from '../models/workflow.model';

const STORAGE_KEY = 'workflows';

@Injectable({
  providedIn: 'root'
})
export class WorkflowService {

  getAll(): Workflow[] {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  saveAll(workflows: Workflow[]) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(workflows));
  }

  create(workflow: Workflow) {
    const workflows = this.getAll();
    workflows.push(workflow);
    this.saveAll(workflows);
  }

  update(updated: Workflow) {
    const workflows = this.getAll().map(w =>
      w.id === updated.id ? updated : w
    );
    this.saveAll(workflows);
  }

  delete(id: number) {
    const workflows = this.getAll().filter(w => w.id !== id);
    this.saveAll(workflows);
  }
}
