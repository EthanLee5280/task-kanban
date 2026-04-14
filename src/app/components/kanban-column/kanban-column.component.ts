import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task, TaskStatus } from '../../models/task.model';
import { TaskCardComponent } from '../task-card/task-card.component';

interface ColumnConfig {
  status: TaskStatus;
  title: string;
  color: string;
  bgColor: string;
}

@Component({
  selector: 'app-kanban-column',
  standalone: true,
  imports: [CommonModule, TaskCardComponent],
  templateUrl: './kanban-column.html'
})
export class KanbanColumnComponent {
  @Input({ required: true }) tasks: Task[] = [];
  @Input({ required: true }) config!: ColumnConfig;
  @Output() edit = new EventEmitter<Task>();
  @Output() delete = new EventEmitter<string>();
  @Output() move = new EventEmitter<{ id: string; status: TaskStatus }>();
}
