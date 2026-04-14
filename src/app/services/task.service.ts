import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, map } from 'rxjs';
import { Task, TaskStatus } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly STORAGE_KEY = 'task-kanban-data';
  private readonly tasks$ = new BehaviorSubject<Task[]>(this.loadTasks());

  getTasks$(): Observable<Task[]> {
    return this.tasks$.asObservable();
  }

  getTasksByStatus$(status: TaskStatus): Observable<Task[]> {
    return this.tasks$.pipe(
      map(tasks => tasks.filter(task => task.status === status))
    );
  }

  searchTasks$(keyword: string): Observable<Task[]> {
    const lowerKeyword = keyword.toLowerCase().trim();
    return this.tasks$.pipe(
      map(tasks => 
        tasks.filter(task => 
          task.title.toLowerCase().includes(lowerKeyword) ||
          task.description.toLowerCase().includes(lowerKeyword)
        )
      )
    );
  }

  addTask(title: string, description: string): void {
    const newTask: Task = {
      id: Date.now().toString(),
      title,
      description,
      status: 'todo',
      createdAt: new Date(),
      updatedAt: new Date()
    };
    const tasks = [...this.tasks$.value, newTask];
    this.saveTasks(tasks);
  }

  updateTask(id: string, updates: Partial<Task>): void {
    const tasks = this.tasks$.value.map(task =>
      task.id === id 
        ? { ...task, ...updates, updatedAt: new Date() } 
        : task
    );
    this.saveTasks(tasks);
  }

  deleteTask(id: string): void {
    const tasks = this.tasks$.value.filter(task => task.id !== id);
    this.saveTasks(tasks);
  }

  moveTask(id: string, newStatus: TaskStatus): void {
    this.updateTask(id, { status: newStatus });
  }

  private loadTasks(): Task[] {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      return data ? JSON.parse(data) : this.getDefaultTasks();
    } catch {
      return this.getDefaultTasks();
    }
  }

  private saveTasks(tasks: Task[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(tasks));
    this.tasks$.next(tasks);
  }

  private getDefaultTasks(): Task[] {
    return [
      {
        id: '1',
        title: '学习 Angular Standalone',
        description: '了解 Standalone 组件的特性和使用方式',
        status: 'todo',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '2',
        title: '使用 RxJS 管理状态',
        description: '掌握 BehaviorSubject 和 Observable 的使用',
        status: 'inProgress',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '3',
        title: '配置 Tailwind CSS',
        description: '完成 Tailwind CSS 在 Angular 中的配置',
        status: 'done',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];
  }
}
