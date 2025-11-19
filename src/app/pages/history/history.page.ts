import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

type ProjectStatus = 'completed' | 'in-progress';

interface HistoryItem {
  id: number;
  title: string;
  status: 'completed' | 'in-progress';
  date: string;
  deadline?: string;
  price?: number;
  domain?: string;
  client?: string;
  description?: string;
  teamSize?: number;
  progress?: number;
}

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './history.page.html',
  styleUrls: ['./history.page.css']
})
export class HistoryPage implements OnInit {
  historyItems: HistoryItem[] = [
    { 
      id: 1, 
      title: 'E-commerce Website', 
      status: 'completed', 
      date: '2023-10-15', 
      price: 2500, 
      domain: 'E-commerce', 
      teamSize: 3,
      description: 'Developed a full-featured e-commerce platform with product catalog, cart, and secure checkout.'
    },
    { 
      id: 2, 
      title: 'Mobile App Development', 
      status: 'in-progress', 
      date: '2023-11-01', 
      price: 3500, 
      domain: 'Mobile', 
      teamSize: 4,
      description: 'Building a cross-platform mobile application with React Native for both iOS and Android platforms.'
    },
    { 
      id: 3, 
      title: 'Portfolio Redesign', 
      status: 'completed', 
      date: '2023-09-20', 
      price: 1200, 
      domain: 'Portfolio',
      description: 'Redesigned and developed a modern, responsive portfolio website with custom animations.'
    },
   
  ];

  filteredItems: HistoryItem[] = [];
  activeFilters: ProjectStatus[] = ['completed', 'in-progress'];

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.filteredItems = [...this.historyItems];
  }

  filterProjects(status: ProjectStatus | 'all', event: Event): void {
    const target = event.target as HTMLInputElement;
    
    if (status === 'all') {
      if (target.checked) {
        this.activeFilters = ['completed', 'in-progress'];
      } else {
        this.activeFilters = [];
      }
    } else {
      if (target.checked) {
        this.activeFilters.push(status);
      } else {
        const index = this.activeFilters.indexOf(status);
        if (index > -1) {
          this.activeFilters.splice(index, 1);
        }
      }
    }

    this.applyFilters();
  }

  private applyFilters(): void {
    if (this.activeFilters.length === 0 || this.activeFilters.length === 2) {
      this.filteredItems = [...this.historyItems];
    } else {
      this.filteredItems = this.historyItems.filter(item => 
        this.activeFilters.includes(item.status)
      );
    }
  }

  viewDetails(id: number): void {
    this.router.navigate(['/project', id.toString()]);
  }

  getTotalEarnings(): number {
    return this.historyItems.reduce((total, item) => total + (item.price || 0), 0);
  }

  getCompletedCount(): number {
    return this.historyItems.filter(item => item.status === 'completed').length;
  }

  formatDate(dateString: string): string {
    const options: Intl.DateTimeFormatOptions = { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  }
  getProjectsByStatus(status: ProjectStatus): HistoryItem[] {
    return this.historyItems.filter(item => item.status === status);
  }
  getStatusIcon(status: ProjectStatus): string {
    return status === 'completed' ? 'fas fa-check-circle' : 'fas fa-clock';
  }
  isTabActive(tab: string): boolean {
    if (tab === 'all') {
      return this.activeFilters.length === 2 || this.activeFilters.length === 0;
    }
    return this.activeFilters.includes(tab as ProjectStatus);
  }

  filterByTab(tab: string): void {
    if (tab === 'all') {
      this.activeFilters = ['completed', 'in-progress'];
    } else {
      this.activeFilters = [tab as ProjectStatus];
    }
    this.applyFilters();
  }

  resetFilters(): void {
    this.activeFilters = ['completed', 'in-progress'];
    this.applyFilters();
  }
}
