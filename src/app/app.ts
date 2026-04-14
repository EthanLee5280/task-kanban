import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Observable, combineLatest, map, startWith } from 'rxjs';
import { Task, TaskStatus } from './models/task.model';
import { TaskService } from './services/task.service';
import { KanbanColumnComponent } from './components/kanban-column/kanban-column.component';
import { TaskModalComponent } from './components/task-modal/task-modal.component';

interface ColumnConfig {
  status: TaskStatus;
  title: string;
  color: string;
  bgColor: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, KanbanColumnComponent, TaskModalComponent],
  templateUrl: './app.html'
})
export class AppComponent implements OnInit {
  searchControl = new FormControl('');
  modalVisible = false;
  editingTask: Task | null = null;
  
  readonly columnConfigs: ColumnConfig[] = [
    { status: 'todo', title: '待办', color: 'bg-gray-400', bgColor: 'bg-gray-50' },
    { status: 'inProgress', title: '进行中', color: 'bg-blue-500', bgColor: 'bg-blue-50' },
    { status: 'done', title: '已完成', color: 'bg-green-500', bgColor: 'bg-green-50' }
  ];

  todoTasks$!: Observable<Task[]>;
  inProgressTasks$!: Observable<Task[]>;
  doneTasks$!: Observable<Task[]>;

  constructor(public taskService: TaskService) {}

  ngOnInit(): void {
    const filteredTasks$ = combineLatest([
      this.taskService.getTasks$(),
      this.searchControl.valueChanges.pipe(startWith(''))
    ]).pipe(
      map(([tasks, keyword]) => {
        if (!keyword) return tasks;
        const lowerKeyword = keyword.toLowerCase();
        return tasks.filter(task =>
          task.title.toLowerCase().includes(lowerKeyword) ||
          task.description.toLowerCase().includes(lowerKeyword)
        );
      })
    );

    this.todoTasks$ = filteredTasks$.pipe(
      map(tasks => tasks.filter(task => task.status === 'todo'))
    );

    this.inProgressTasks$ = filteredTasks$.pipe(
      map(tasks => tasks.filter(task => task.status === 'inProgress'))
    );

    this.doneTasks$ = filteredTasks$.pipe(
      map(tasks => tasks.filter(task => task.status === 'done'))
    );
  }

  openModal(task?: Task): void {
    this.editingTask = task || null;
    this.modalVisible = true;
  }

  closeModal(): void {
    this.editingTask = null;
    this.modalVisible = false;
  }

  onSaveTask(data: { title: string; description: string }): void {
    if (this.editingTask) {
      this.taskService.updateTask(this.editingTask.id, data);
    } else {
      this.taskService.addTask(data.title, data.description);
    }
  }
}
