import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface Domain {
  id: string;
  name: string;
  description: string;
  icon: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.css']
})
export class HomePage {
  domains: Domain[] = [
    {
      id: 'web',
      name: 'Web Development',
      description: 'Build responsive and interactive websites using modern web technologies.',
      icon: '🌐'
    },
    {
      id: 'mobile',
      name: 'Mobile Development',
      description: 'Create cross-platform mobile applications',
      icon: '📱'
    },
    {
      id: 'data-science',
      name: 'Data Science',
      description: 'Analyze and visualize complex data sets',
      icon: '📊'
    },
    {
      id: 'ui-ux',
      name: 'UI/UX Design',
      description: 'Design beautiful and intuitive user interfaces',
      icon: '🎨'
    },
    {
      id: 'devops',
      name: 'DevOps',
      description: 'Automate and optimize development workflows',
      icon: '⚙️'
    },
   
    {
      id: 'blockchain',
      name: 'Blockchain',
      description: 'Develop decentralized applications',
      icon: '⛓️'
    }
  ];

  constructor(private router: Router) {}

  viewDomain(domainId: string) {
    this.router.navigate(['/domain', domainId]);
  }
}
