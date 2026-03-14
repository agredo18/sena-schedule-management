import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../core/api.service';

@Component({
  selector: 'app-ambientes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ambientes.component.html',
  styleUrls: ['./ambientes.component.css']
})
export class AmbientesComponent implements OnInit {
  ambientes: any[] = [];
  errorMessage = '';
  loading = true;

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.apiService.getAmbientes().subscribe({
      next: (data) => {
        this.ambientes = data;
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Error cargando ambientes';
        this.loading = false;
      }
    });
  }
}
