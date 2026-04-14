import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Task, TaskStatus, CreateTaskDto, UpdateTaskDto } from '../../models/task.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div *ngIf="isOpen" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
         (click)="onCancel.emit()">
      <div class="bg-white rounded-xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto"
           (click)="$event.stopPropagation()">
        
        <div class="p-6">
          <h2 class="text-xl font-bold text-gray-800 mb-4">
            {{ isEditMode ? '编辑任务' : '新建任务' }}
          </h2>
          
          <form (ngSubmit)="onSubmit()">
            <div class="mb-4">
              <label class="block text-sm font-medium text-gray-700 mb-1">标题 *</label>
              <input type="text" 
                     [(ngModel)]="formData.title" 
                     name="title"
                     placeholder="输入任务标题"
                     class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                     required>
            </div>
            
            <div class="mb-4">
              <label class="block text-sm font-medium text-gray-700 mb-1">描述</label>
              <textarea [(ngModel)]="formData.description" 
                        name="description"
                        placeholder="输入任务描述"
                        rows="4"
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"></textarea>
            </div>
            
            <div *ngIf="isEditMode" class="mb-4">
              <label class="block text-sm font-medium text-gray-700 mb-1">状态</label>
              <select [(ngModel)]="formData.status" 
                      name="status"
                      class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all">
                <option value="todo">待办</option>
                <option value="in-progress">进行中</option>
                <option value="done">完成</option>
              </select>
            </div>
            
            <div class="flex gap-3 pt-2">
              <button type="button" 
                      (click)="onCancel.emit()"
                      class="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                取消
              </button>
              <button type="submit" 
                      [disabled]="!formData.title.trim()"
                      class="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed">
                {{ isEditMode ? '保存' : '创建' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `
})
export class TaskFormComponent {
  @Input() isOpen = false;
  @Input() task: Task | null = null;
  @Output() onSave = new EventEmitter<CreateTaskDto | UpdateTaskDto>();
  @Output() onCancel = new EventEmitter<void>();

  formData = {
    title: '',
    description: '',
    status: 'todo' as TaskStatus
  };

  get isEditMode(): boolean {
    return this.task !== null;
  }

  ngOnChanges(): void {
    if (this.task) {
      this.formData = {
        title: this.task.title,
        description: this.task.description,
        status: this.task.status
      };
    } else {
      this.formData = {
        title: '',
        description: '',
        status: 'todo'
      };
    }
  }

  onSubmit(): void {
    if (!this.formData.title.trim()) return;
    
    if (this.isEditMode) {
      this.onSave.emit({
        title: this.formData.title,
        description: this.formData.description,
        status: this.formData.status
      });
    } else {
      this.onSave.emit({
        title: this.formData.title,
        description: this.formData.description
      });
    }
  }
}
