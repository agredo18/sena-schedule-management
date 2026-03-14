import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/api.service';

@Component({
  selector: 'app-instructores',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './instructores.component.html',
  styleUrls: ['./instructores.component.css']
})
export class InstructoresComponent implements OnInit {
  instructores: any[] = [];
  errorMessage = '';
  loading = true;
  
  showForm = false;
  isEditing = false;
  currentInstructor: any = {
    nombre: '', apellido: '', identificacion: null, genero: 'otro', municipio: 1, cargo: 'instructor', estado: 'activo'
  };

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.loadInstructores();
  }

  loadInstructores() {
    this.loading = true;
    this.apiService.getInstructores().subscribe({
      next: (data) => {
        this.instructores = data;
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Error cargando instructores';
        this.loading = false;
      }
    });
  }

  openCreateForm() {
    this.isEditing = false;
    this.currentInstructor = { nombre: '', apellido: '', identificacion: null, genero: 'otro', municipio: 1, cargo: 'instructor', estado: 'activo' };
    this.showForm = true;
  }

  openEditForm(instructor: any) {
    this.isEditing = true;
    this.currentInstructor = { ...instructor };
    this.showForm = true;
  }

  cancelForm() {
    this.showForm = false;
  }

  saveInstructor() {
    if (this.isEditing) {
      this.apiService.updateInstructor(this.currentInstructor.id_persona, this.currentInstructor).subscribe({
        next: () => {
          this.showForm = false;
          this.loadInstructores();
        },
        error: (err) => alert('Error actualizando instructor')
      });
    } else {
      this.apiService.createInstructor(this.currentInstructor).subscribe({
        next: () => {
          this.showForm = false;
          this.loadInstructores();
        },
        error: (err) => alert('Error creando instructor')
      });
    }
  }

  deleteInstructor(id: number) {
    if (confirm('¿Está seguro de eliminar este instructor?')) {
      this.apiService.deleteInstructor(id).subscribe({
        next: () => this.loadInstructores(),
        error: (err) => alert('Error eliminando instructor')
      });
    }
  }
}
