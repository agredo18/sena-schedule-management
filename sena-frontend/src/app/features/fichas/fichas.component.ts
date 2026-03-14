import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../core/api.service';

@Component({
  selector: 'app-fichas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './fichas.component.html',
  styleUrls: ['./fichas.component.css']
})
export class FichasComponent implements OnInit {
  fichas: any[] = [];
  errorMessage = '';
  loading = true;

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.apiService.getFichas().subscribe({
      next: (data) => {
        this.fichas = data;
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Error cargando fichas';
        this.loading = false;
      }
    });
  }
}
