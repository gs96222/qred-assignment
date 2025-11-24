import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { DashboardService } from '../services/dashboard.service';
import { DashboardResponse } from '../models';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class DashboardPage implements OnInit {

  public dashboardData?: DashboardResponse;
  public loading = true;
  public error = '';

  private readonly COMPANY_ID = '33c70171-0f3b-4aed-956b-c7cfb32530fa';

  constructor(private dashboardService: DashboardService) { }

  ngOnInit() {
    this.loadDashboard();
  }

  loadDashboard() {
    this.loading = true;
    this.error = '';

    this.dashboardService.getDashboardData(this.COMPANY_ID).subscribe({
      next: (response) => {
        this.dashboardData = response.data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error while loading dashboard - ', err);
        this.error = 'Failed to load dashboard data';
        this.loading = false;
      }
    });
  }

}
