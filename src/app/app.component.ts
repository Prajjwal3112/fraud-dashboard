import { Component, OnInit, OnDestroy } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit, OnDestroy {

  stats: any = {};
  fraudAlerts: any[] = [];
  recentTransactions: any[] = [];
  loading = true;
  private refreshInterval: any;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadData();
    // Auto refresh every 5 seconds
    this.refreshInterval = setInterval(() => this.loadData(), 5000);
  }

  ngOnDestroy() {
    if (this.refreshInterval) {
      clearInterval(this.refreshInterval);
    }
  }

  loadData() {
    this.http.get('http://localhost:8080/api/transactions/dashboard')
      .subscribe((data: any) => {
        this.stats = data;
        this.loading = false;
      });

    this.http.get<any[]>('http://localhost:8080/api/transactions/fraud-alerts')
      .subscribe((data: any[]) => {
        this.fraudAlerts = data.slice(-10).reverse();
      });

    this.http.get<any[]>('http://localhost:8080/api/transactions')
      .subscribe((data: any[]) => {
        this.recentTransactions = data.slice(-10).reverse();
      });
  }

  getRiskClass(riskLevel: string): string {
    switch(riskLevel) {
      case 'HIGH': return 'risk-high';
      case 'MEDIUM': return 'risk-medium';
      case 'LOW': return 'risk-low';
      default: return '';
    }
  }

  formatAmount(amount: number): string {
    return '₹' + amount.toLocaleString('en-IN');
  }
}