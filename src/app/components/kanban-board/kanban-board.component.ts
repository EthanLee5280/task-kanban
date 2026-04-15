import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable, Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { TaskService } from '../../services/task.service';
import { Task, TaskStatus } from '../../models/task.model';
import { TaskCardComponent } from '../task-card/task-card.component';
import { TaskFormComponent } from '../task-form/task-form.component';

type ColumnType = {
  id: TaskStatus;
  title: string;
  color: string;
};

@Component({
  selector: 'app-kanban-board',
  standalone: true,
  imports: [CommonModule, FormsModule, TaskCardComponent, TaskFormComponent],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Header -->
      <header class="bg-white shadow-sm border-b sticky top-0 z-10">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <h1 class="text-xl sm:text-2xl font-bold text-gray-800">个人任务看板</h1>
            
            <div class="flex flex-col sm:flex-row gap-3">
              <!-- Search -->
              <div class="relative">
                <input
                  type="text"
                  [ngModel]="searchKeyword"
                  (input)="onSearchInput($event)"
                  placeholder="搜索任务..."
                  class="w-full sm:w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <svg class="absolute left-3 top-2.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              
              <!-- Add Button -->
              <button
                (click)="openAddModal()"
                class="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                </svg>
                <span>新建任务</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <!-- Kanban Board -->
      <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <!-- Mobile View: Single Column with Tabs -->
        <div class="lg:hidden">
          <!-- Tab Navigation -->
          <div class="flex border-b border-gray-200 mb-4">
            <button
              *ngFor="let column of columns"
              (click)="selectedMobileColumn = column.id"
              [class.border-b-2]="selectedMobileColumn === column.id"
              [class.border-blue-500]="selectedMobileColumn === column.id"
              [class.text-blue-600]="selectedMobileColumn === column.id"
              class="flex-1 py-3 text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors"
            >
              {{ column.title }}
              <span class="ml-1 text-xs bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full">
                {{ getTasksByStatus(column.id).length }}
              </span>
            </button>
          </div>

          <!-- Mobile Column Content -->
          <div class="bg-gray-100 rounded-lg p-4 min-h-[400px]">
            <div class="flex items-center justify-between mb-3">
              <h2 class="font-semibold text-gray-700">
                {{ getColumnTitle(selectedMobileColumn) }}
              </h2>
              <span class="text-sm text-gray-500">
                {{ getTasksByStatus(selectedMobileColumn).length }} 个任务
              </span>
            </div>
            
            <app-task-card
              *ngFor="let task of getTasksByStatus(selectedMobileColumn)"
              [task]="task"
              (edit)="openEditModal($event)"
              (delete)="deleteTask($event)"
              (move)="moveTask($event.id, $event.status)"
            ></app-task-card>
            
            <div *ngIf="getTasksByStatus(selectedMobileColumn).length === 0" class="text-center py-8 text-gray-400">
              <svg class="w-12 h-12 mx-auto mb-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              <p>暂无任务</p>
            </div>
          </div>
        </div>

        <!-- Desktop View: Three Columns -->
        <div class="hidden lg:grid lg:grid-cols-3 gap-6">
          <div
            *ngFor="let column of columns"
            class="bg-gray-100 rounded-lg p-4 min-h-[600px]"
          >
            <div class="flex items-center justify-between mb-4">
              <div class="flex items-center gap-2">
                <div [class]="'w-3 h-3 rounded-full ' + column.color"></div>
                <h2 class="font-semibold text-gray-700">{{ column.title }}</h2>
              </div>
              <span class="text-sm text-gray-500 bg-gray-200 px-2 py-1 rounded-full">
                {{ getTasksByStatus(column.id).length }}
              </span>
            </div>
            
            <div class="space-y-3">
              <app-task-card
                *ngFor="let task of getTasksByStatus(column.id)"
                [task]="task"
                (edit)="openEditModal($event)"
                (delete)="deleteTask($event)"
                (move)="moveTask($event.id, $event.status)"
              ></app-task-card>
              
              <div *ngIf="getTasksByStatus(column.id).length === 0" class="text-center py-8 text-gray-400">
                <svg class="w-12 h-12 mx-auto mb-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                <p class="text-sm">暂无任务</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <!-- Task Form Modal -->
      <app-task-form
        *ngIf="showModal"
        [task]="editingTask"
        (save)="saveTask($event)"
        (close)="closeModal()"
      ></app-task-form>
    </div>
  `
})
export class KanbanBoardComponent implements OnInit {
  tasks: Task[] = [];
  searchKeyword = '';
  showModal = false;
  editingTask: Task | null = null;
  selectedMobileColumn: TaskStatus = 'todo';

  columns: ColumnType[] = [
    { id: 'todo', title: '待办', color: 'bg-gray-400' },
    { id: 'in-progress', title: '进行中', color: 'bg-blue-500' },
    { id: 'done', title: '完成', color: 'bg-green-500' }
  ];

  private searchSubject = new Subject<string>();

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    // Subscribe to filtered tasks
    this.taskService.filteredTasks$.subscribe(tasks => {
      this.tasks = tasks;
    });

    // Setup search debounce
    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(keyword => {
      this.taskService.setFilter({ searchKeyword: keyword });
    });

    // Add some sample tasks
    this.addSampleTasks();
  }

  addSampleTasks(): void {
    const sampleTasks = [
      { title: '完成项目文档', description: '编写项目的技术文档和用户手册', status: 'todo' as TaskStatus },
      { title: '代码审查', description: '审查团队成员提交的代码', status: 'in-progress' as TaskStatus },
      { title: '修复登录bug', description: '解决用户反馈的登录问题', status: 'done' as TaskStatus }
    ];

    sampleTasks.forEach(task => {
      this.taskService.addTask(task.title, task.description);
      const tasks = this.taskService['tasksSubject'].value;
      const lastTask = tasks[tasks.length - 1];
      this.taskService.moveTask(lastTask.id, task.status);
    });
  }

  getTasksByStatus(status: TaskStatus): Task[] {
    return this.tasks.filter(task => task.status === status);
  }

  getColumnTitle(status: TaskStatus): string {
    const column = this.columns.find(c => c.id === status);
    return column?.title || '';
  }

  onSearchInput(event: Event): void {
    const keyword = (event.target as HTMLInputElement).value;
    this.searchKeyword = keyword;
    this.searchSubject.next(keyword);
  }

  openAddModal(): void {
    this.editingTask = null;
    this.showModal = true;
  }

  openEditModal(task: Task): void {
    this.editingTask = task;
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.editingTask = null;
  }

  saveTask(data: { title: string; description: string }): void {
    if (this.editingTask) {
      this.taskService.updateTask(this.editingTask.id, data);
    } else {
      this.taskService.addTask(data.title, data.description);
    }
    this.closeModal();
  }

  deleteTask(id: string): void {
    if (confirm('确定要删除这个任务吗？')) {
      this.taskService.deleteTask(id);
    }
  }

  moveTask(id: string, status: TaskStatus): void {
    this.taskService.moveTask(id, status);
  }
}
