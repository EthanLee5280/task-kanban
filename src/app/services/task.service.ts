import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, map, combineLatest } from 'rxjs';
import { Task, TaskStatus, CreateTaskDto, UpdateTaskDto } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private readonly STORAGE_KEY = 'task-kanban-tasks';
  
  private tasksSubject = new BehaviorSubject<Task[]>(this.loadFromStorage());
  tasks$ = this.tasksSubject.asObservable();
  
  private searchTermSubject = new BehaviorSubject<string>('');
  searchTerm$ = this.searchTermSubject.asObservable();

  filteredTasks$: Observable<Task[]> = combineLatest([
    this.tasks$,
    this.searchTerm$
  ]).pipe(
    map(([tasks, searchTerm]) => {
      const term = searchTerm.toLowerCase().trim();
      if (!term) return tasks;
      return tasks.filter(task => 
        task.title.toLowerCase().includes(term) ||
        task.description.toLowerCase().includes(term)
      );
    })
  );

  getTasksByStatus(status: TaskStatus): Observable<Task[]> {
    return this.filteredTasks$.pipe(
      map(tasks => tasks.filter(task => task.status === status))
    );
  }

  setSearchTerm(term: string): void {
    this.searchTermSubject.next(term);
  }

  createTask(dto: CreateTaskDto): Task {
    const tasks = this.tasksSubject.getValue();
    const newTask: Task = {
      id: this.generateId(),
      title: dto.title,
      description: dto.description,
      status: 'todo',
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    const updatedTasks = [...tasks, newTask];
    this.updateTasks(updatedTasks);
    return newTask;
  }

  updateTask(id: string, dto: UpdateTaskDto): Task | null {
    const tasks = this.tasksSubject.getValue();
    const index = tasks.findIndex(t => t.id === id);
    
    if (index === -1) return null;
    
    const updatedTask: Task = {
      ...tasks[index],
      ...dto,
      updatedAt: new Date()
    };
    
    const updatedTasks = [...tasks];
    updatedTasks[index] = updatedTask;
    this.updateTasks(updatedTasks);
    return updatedTask;
  }

  deleteTask(id: string): boolean {
    const tasks = this.tasksSubject.getValue();
    const filteredTasks = tasks.filter(t => t.id !== id);
    
    if (filteredTasks.length === tasks.length) return false;
    
    this.updateTasks(filteredTasks);
    return true;
  }

  moveTask(id: string, newStatus: TaskStatus): Task | null {
    return this.updateTask(id, { status: newStatus });
  }

  getTaskById(id: string): Task | undefined {
    return this.tasksSubject.getValue().find(t => t.id === id);
  }

  private updateTasks(tasks: Task[]): void {
    this.tasksSubject.next(tasks);
    this.saveToStorage(tasks);
  }

  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  private saveToStorage(tasks: Task[]): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(tasks));
    } catch (e) {
      console.error('Failed to save tasks to localStorage', e);
    }
  }

  private loadFromStorage(): Task[] {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        const tasks = JSON.parse(stored);
        return tasks.map((t: Task) => ({
          ...t,
          createdAt: new Date(t.createdAt),
          updatedAt: new Date(t.updatedAt)
        }));
      }
    } catch (e) {
      console.error('Failed to load tasks from localStorage', e);
    }
    return [];
  }
}
