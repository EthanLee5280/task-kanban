import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task, TaskStatus } from '../../models/task.model';

@Component({
  selector: 'app-task-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-white rounded-lg shadow-md p-4 mb-3 border-l-4 transition-all duration-200 hover:shadow-lg group"
         [class.border-yellow-400]="task.status === 'todo'"
         [class.border-blue-400]="task.status === 'in-progress'"
         [class.border-green-400]="task.status === 'done'">
      
      <div class="flex justify-between items-start mb-2">
        <h3 class="font-semibold text-gray-800 text-sm md:text-base flex-1 pr-2">{{ task.title }}</h3>
        <div class="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button (click)="onEdit.emit()" 
                  class="text-blue-500 hover:text-blue-700 p-1 rounded hover:bg-blue-50">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
            </svg>
          </button>
          <button (click)="onDelete.emit()" 
                  class="text-red-500 hover:text-red-700 p-1 rounded hover:bg-red-50">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
            </svg>
          </button>
        </div>
      </div>
      
      <p class="text-gray-600 text-xs md:text-sm mb-3 line-clamp-2">{{ task.description }}</p>
      
      <div class="flex justify-between items-center">
        <span class="text-xs text-gray-400">
          {{ task.updatedAt | date:'MM/dd HH:mm' }}
        </span>
        
        <div class="flex gap-1">
          <button *ngIf="task.status !== 'todo'" 
                  (click)="onMove.emit('todo')"
                  class="px-2 py-1 text-xs rounded bg-yellow-100 text-yellow-700 hover:bg-yellow-200 transition-colors">
            待办
          </button>
          <button *ngIf="task.status !== 'in-progress'" 
                  (click)="onMove.emit('in-progress')"
                  class="px-2 py-1 text-xs rounded bg-blue-100 text-blue-700 hover:bg-blue-200 transition-colors">
            进行中
          </button>
          <button *ngIf="task.status !== 'done'" 
                  (click)="onMove.emit('done')"
                  class="px-2 py-1 text-xs rounded bg-green-100 text-green-700 hover:bg-green-200 transition-colors">
            完成
          </button>
        </div>
      </div>
    </div>
  `
})
export class TaskCardComponent {
  @Input() task!: Task;
  @Output() onEdit = new EventEmitter<void>();
  @Output() onDelete = new EventEmitter<void>();
  @Output() onMove = new EventEmitter<TaskStatus>();
}
