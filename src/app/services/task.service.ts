import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, combineLatest, map } from 'rxjs';
import { Task, TaskStatus, TaskFilter } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private tasksSubject = new BehaviorSubject<Task[]>([]);
  private filterSubject = new BehaviorSubject<TaskFilter>({});

  tasks$ = this.tasksSubject.asObservable();
  filter$ = this.filterSubject.asObservable();

  filteredTasks$: Observable<Task[]> = combineLatest([
    this.tasks$,
    this.filter$
  ]).pipe(
    map(([tasks, filter]) => this.applyFilter(tasks, filter))
  );

  private applyFilter(tasks: Task[], filter: TaskFilter): Task[] {
    return tasks.filter(task => {
      const matchesSearch = !filter.searchKeyword ||
        task.title.toLowerCase().includes(filter.searchKeyword.toLowerCase()) ||
        task.description.toLowerCase().includes(filter.searchKeyword.toLowerCase());

      const matchesStatus = !filter.status || task.status === filter.status;

      return matchesSearch && matchesStatus;
    });
  }

  addTask(title: string, description: string): void {
    const newTask: Task = {
      id: this.generateId(),
      title,
      description,
      status: 'todo',
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const currentTasks = this.tasksSubject.value;
    this.tasksSubject.next([...currentTasks, newTask]);
  }

  updateTask(id: string, updates: Partial<Task>): void {
    const currentTasks = this.tasksSubject.value;
    const updatedTasks = currentTasks.map(task =>
      task.id === id
        ? { ...task, ...updates, updatedAt: new Date() }
        : task
    );
    this.tasksSubject.next(updatedTasks);
  }

  deleteTask(id: string): void {
    const currentTasks = this.tasksSubject.value;
    this.tasksSubject.next(currentTasks.filter(task => task.id !== id));
  }

  moveTask(id: string, status: TaskStatus): void {
    this.updateTask(id, { status });
  }

  setFilter(filter: TaskFilter): void {
    this.filterSubject.next({ ...this.filterSubject.value, ...filter });
  }

  clearFilter(): void {
    this.filterSubject.next({});
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}
