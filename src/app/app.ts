import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { Task, TaskStatus, CreateTaskDto, UpdateTaskDto } from './models/task.model';
import { TaskService } from './services/task.service';
import { KanbanColumnComponent } from './components/kanban-column/kanban-column.component';
import { TaskFormComponent } from './components/task-form/task-form.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, KanbanColumnComponent, TaskFormComponent],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <header class="bg-white shadow-sm sticky top-0 z-40">
        <div class="max-w-7xl mx-auto px-4 py-4">
          <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <h1 class="text-2xl md:text-3xl font-bold text-gray-800">
              📋 个人任务看板
            </h1>
            
            <div class="flex flex-col sm:flex-row gap-3">
              <div class="relative">
                <svg class="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                </svg>
                <input type="text" 
                       [(ngModel)]="searchTerm"
                       (ngModelChange)="onSearch($event)"
                       placeholder="搜索任务..."
                       class="w-full sm:w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all">
              </div>
              
              <button (click)="openCreateForm()"
                      class="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center gap-2 font-medium">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
                </svg>
                新建任务
              </button>
            </div>
          </div>
        </div>
      </header>
      
      <main class="max-w-7xl mx-auto px-4 py-6">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          <app-kanban-column 
            title="待办" 
            status="todo"
            [tasks]="todoTasks$ | async"
            (editTask)="onEditTask($event)"
            (deleteTask)="onDeleteTask($event)"
            (moveTask)="onMoveTask($event)">
          </app-kanban-column>
          
          <app-kanban-column 
            title="进行中" 
            status="in-progress"
            [tasks]="inProgressTasks$ | async"
            (editTask)="onEditTask($event)"
            (deleteTask)="onDeleteTask($event)"
            (moveTask)="onMoveTask($event)">
          </app-kanban-column>
          
          <app-kanban-column 
            title="完成" 
            status="done"
            [tasks]="doneTasks$ | async"
            (editTask)="onEditTask($event)"
            (deleteTask)="onDeleteTask($event)"
            (moveTask)="onMoveTask($event)">
          </app-kanban-column>
        </div>
        
        <div class="mt-8 text-center text-gray-500 text-sm" *ngIf="(totalTasks$ | async) === 0">
          <p class="mb-2">还没有任务，点击"新建任务"开始吧！</p>
        </div>
      </main>
    </div>
    
    <app-task-form 
      [isOpen]="isFormOpen"
      [task]="editingTask"
      (onSave)="onSaveTask($event)"
      (onCancel)="closeForm()">
    </app-task-form>
  `
})
export class App implements OnInit {
  searchTerm = '';
  isFormOpen = false;
  editingTask: Task | null = null;
  
  todoTasks$!: Observable<Task[]>;
  inProgressTasks$!: Observable<Task[]>;
  doneTasks$!: Observable<Task[]>;
  totalTasks$!: Observable<number>;

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.todoTasks$ = this.taskService.getTasksByStatus('todo');
    this.inProgressTasks$ = this.taskService.getTasksByStatus('in-progress');
    this.doneTasks$ = this.taskService.getTasksByStatus('done');
    this.totalTasks$ = new Observable(observer => {
      this.taskService.tasks$.subscribe(tasks => observer.next(tasks.length));
    });
  }

  onSearch(term: string): void {
    this.taskService.setSearchTerm(term);
  }

  openCreateForm(): void {
    this.editingTask = null;
    this.isFormOpen = true;
  }

  onEditTask(task: Task): void {
    this.editingTask = task;
    this.isFormOpen = true;
  }

  onDeleteTask(task: Task): void {
    if (confirm(`确定要删除任务 "${task.title}" 吗？`)) {
      this.taskService.deleteTask(task.id);
    }
  }

  onMoveTask(event: { task: Task; newStatus: TaskStatus }): void {
    this.taskService.moveTask(event.task.id, event.newStatus);
  }

  onSaveTask(dto: CreateTaskDto | UpdateTaskDto): void {
    if (this.editingTask) {
      this.taskService.updateTask(this.editingTask.id, dto as UpdateTaskDto);
    } else {
      this.taskService.createTask(dto as CreateTaskDto);
    }
    this.closeForm();
  }

  closeForm(): void {
    this.isFormOpen = false;
    this.editingTask = null;
  }
}
