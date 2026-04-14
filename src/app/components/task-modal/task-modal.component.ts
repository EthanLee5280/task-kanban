import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './task-modal.html'
})
export class TaskModalComponent implements OnInit {
  @Input() visible = false;
  @Input() task: Task | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<{ title: string; description: string }>();

  isEdit = false;
  taskForm!: ReturnType<typeof this.fb.group>;

  constructor(private fb: FormBuilder) {
    this.taskForm = this.fb.group({
      title: ['', Validators.required],
      description: ['']
    });
  }

  ngOnInit(): void {
    if (this.task) {
      this.isEdit = true;
      this.taskForm.patchValue({
        title: this.task.title,
        description: this.task.description
      });
    } else {
      this.isEdit = false;
      this.taskForm.reset({ title: '', description: '' });
    }
  }

  onClose(): void {
    this.taskForm.reset();
    this.close.emit();
  }

  onSubmit(): void {
    if (this.taskForm.valid) {
      const { title, description } = this.taskForm.value;
      this.save.emit({ title: title!, description: description || '' });
      this.onClose();
    }
  }
}
