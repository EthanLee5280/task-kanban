import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task, TaskStatus } from '../../models/task.model';
import { TaskCardComponent } from '../task-card/task-card.component';

@Component({
  selector: 'app-kanban-column',
  standalone: true,
  imports: [CommonModule, TaskCardComponent],
  template: `
    <div class="bg-gray-100 rounded-xl p-3 md:p-4 min-h-[200px] md:min-h-[500px]">
      <div class="flex items-center justify-between mb-4">
        <div class="flex items-center gap-2">
          <span class="w-3 h-3 rounded-full"
                [class.bg-yellow-400]="status === 'todo'"
                [class.bg-blue-400]="status === 'in-progress'"
                [class.bg-green-400]="status === 'done'"></span>
          <h2 class="font-bold text-gray-700 text-sm md:text-base">{{ title }}</h2>
          <span class="bg-gray-300 text-gray-600 text-xs px-2 py-0.5 rounded-full">
            {{ (tasks?.length) || 0 }}
          </span>
        </div>
      </div>
      
      <div class="space-y-2 overflow-y-auto max-h-[calc(100vh-280px)] md:max-h-[calc(100vh-250px)]">
        <app-task-card *ngFor="let task of (tasks || [])"
                       [task]="task"
                       (onEdit)="onEditTask(task)"
                       (onDelete)="onDeleteTask(task)"
                       (onMove)="onMoveTask(task, $event)">
        </app-task-card>
        
        <div *ngIf="!tasks || tasks.length === 0" 
             class="text-center py-8 text-gray-400 text-sm">
          暂无任务
        </div>
      </div>
    </div>
  `
})
export class KanbanColumnComponent {
  @Input() title = '';
  @Input() status: TaskStatus = 'todo';
  @Input() tasks: Task[] | null = [];
  @Output() editTask = new EventEmitter<Task>();
  @Output() deleteTask = new EventEmitter<Task>();
  @Output() moveTask = new EventEmitter<{ task: Task; newStatus: TaskStatus }>();

  onEditTask(task: Task): void {
    this.editTask.emit(task);
  }

  onDeleteTask(task: Task): void {
    this.deleteTask.emit(task);
  }

  onMoveTask(task: Task, newStatus: TaskStatus): void {
    this.moveTask.emit({ task, newStatus });
  }
}
