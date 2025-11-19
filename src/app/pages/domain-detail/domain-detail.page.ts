import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ImageService } from '../../services/image.service';

interface Project {
  id: number;
  title: string;
  description: string;
  price: number;
  duration: string;
  skills: string[];
  posted: Date;
  location: string;
  type: 'full-time' | 'part-time' | 'contract' | 'freelance';
  experience: 'entry' | 'intermediate' | 'expert';
  image: string;
  applied?: boolean;
}

@Component({
  selector: 'app-domain-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './domain-detail.page.html',
  styleUrls: ['./domain-detail.page.css'],
  providers: [ImageService]
})
export class DomainDetailPage implements OnInit {
  domainId: string | null = null;
  domainName: string = '';
  domainDescription: string = '';
  projects: Project[] = [];
  isLoading: boolean = true;

  private domainWorks: { [key: string]: { name: string; description: string; projects: Project[] } } = {
    'web': {
      name: 'Web Development',
      description: 'Build modern and responsive websites and web applications',
      projects: [
        {
          id: 1,
          title: 'E-commerce Website',
          description: 'Build a full-featured online store with product catalog, cart, and payment integration',
          price: 2500,
          duration: '4 weeks',
          skills: ['HTML', 'CSS', 'JavaScript', 'React'],
          posted: new Date('2023-10-20'),
          location: 'Remote',
          type: 'contract',
          experience: 'intermediate',
          image: 'assets/images/web1.jpg'
        },
        {
          id: 2,
          title: 'Portfolio Website',
          description: 'Create a professional portfolio website with modern design and animations',
          price: 800,
          duration: '2 weeks',
          skills: ['HTML', 'CSS', 'JavaScript', 'GSAP'],
          posted: new Date('2023-10-15'),
          location: 'Remote',
          type: 'freelance',
          experience: 'entry',
          image: 'assets/images/web2.jpg'
        },
        {
          id: 101,
          title: 'Corporate Website Redesign',
          description: 'Modernize and improve the user experience of an existing corporate website',
          price: 3500,
          duration: '5 weeks',
          skills: ['React', 'TypeScript', 'Tailwind CSS'],
          posted: new Date('2023-10-22'),
          location: 'Remote',
          type: 'contract',
          experience: 'intermediate',
          image: 'assets/images/web3.jpg'
        },
        
      ]
    },
    'mobile': {
      name: 'Mobile Development',
      description: 'Create cross-platform mobile applications',
      projects: [
        {
          id: 3,
          title: 'Fitness Tracking App',
          description: 'Develop a mobile app to track workouts and nutrition',
          price: 3500,
          duration: '6 weeks',
          skills: ['React Native', 'Firebase', 'Redux'],
          posted: new Date('2023-10-18'),
          location: 'Remote',
          type: 'full-time',
          experience: 'intermediate',
          image: 'assets/images/mobile1.jpg'
        },
        {
          id: 4,
          title: 'Food Delivery App',
          description: 'Build a food ordering and delivery application with good UI',
          price: 4500,
          duration: '8 weeks',
          skills: ['Flutter', 'Node.js', 'MongoDB'],
          posted: new Date('2023-10-10'),
          location: 'Remote',
          type: 'contract',
          experience: 'expert',
          image: 'assets/images/mobile2.jpg'
        },
        {
          id: 201,
          title: 'Social Media App',
          description: 'Create a social networking app with real-time messaging and media sharing',
          price: 6000,
          duration: '10 weeks',
          skills: ['Flutter', 'Firebase', 'WebSockets'],
          posted: new Date('2023-10-20'),
          location: 'Remote',
          type: 'full-time',
          experience: 'expert',
          image: 'assets/images/mobile3.jpg'
        },
      ]
    },
    'data-science': {
      name: 'Data Science',
      description: 'Analyze and visualize complex data sets',
      projects: [
        {
          id: 5,
          title: 'Sales Prediction Model',
          description: 'Build a machine learning model to predict future sales',
          price: 2800,
          duration: '3 weeks',
          skills: ['Python', 'Pandas', 'Scikit-learn', 'Matplotlib'],
          posted: new Date('2023-10-12'),
          location: 'Remote',
          type: 'contract',
          experience: 'intermediate',
          image: 'assets/images/ds1.jpg'
        },
        {
          id: 6,
          title: 'Customer Segmentation Analysis',
          description: 'Analyze customer data to identify distinct segments',
          price: 2000,
          duration: '2 weeks',
          skills: ['Python', 'K-means', 'PCA', 'Seaborn'],
          posted: new Date('2023-10-05'),
          location: 'Remote',
          type: 'part-time',
          experience: 'entry',
          image: 'assets/images/ds2.jpg'
        },
        {
          id: 301,
          title: 'Sentiment Analysis for Product Reviews',
          description: 'Develop a model to analyze customer sentiment from product reviews',
          price: 3200,
          duration: '4 weeks',
          skills: ['NLP', 'TensorFlow', 'NLTK', 'Python'],
          posted: new Date('2023-10-19'),
          location: 'Remote',
          type: 'contract',
          experience: 'intermediate',
          image: 'assets/images/ds3.jpg'
        },
      ]
    },
    'ui-ux': {
      name: 'UI/UX Design',
      description: 'Design beautiful and intuitive user interfaces',
      projects: [
        {
          id: 7,
          title: 'Mobile App Redesign',
          description: 'Redesign the user interface for a mobile banking app',
          price: 1800,
          duration: '3 weeks',
          skills: [ 'UI/UX', 'Prototyping', 'User Research'],
          posted: new Date('2023-10-08'),
          location: 'Remote',
          type: 'contract',
          experience: 'intermediate',
          image: 'assets/images/ui1.jpg'
        },
        {
          id: 8,
          title: 'Website UI Kit',
          description: 'Create a comprehensive UI kit for a SaaS platform',
          price: 2500,
          duration: '4 weeks',
          skills: ['Sketch', 'Adobe XD', 'Design Systems'],
          posted: new Date('2023-09-28'),
          location: 'Remote',
          type: 'contract',
          experience: 'expert',
          image: 'assets/images/ui2.jpg'
        },
        {
          id: 401,
          title: 'E-commerce App Design',
          description: 'Design a seamless shopping experience for a fashion retail app',
          price: 3000,
          duration: '5 weeks',
          skills: ['UI/UX', 'User Flows', 'Prototyping'],
          posted: new Date('2023-10-21'),
          location: 'Remote',
          type: 'contract',
          experience: 'intermediate',
          image: 'assets/images/ui3.jpg'
        },
      ]
    },
    'devops': {
      name: 'DevOps',
      description: 'Automate and optimize development workflows',
      projects: [
        {
          id: 9,
          title: 'CI/CD Pipeline Setup',
          description: 'Set up continuous integration and deployment pipeline',
          price: 3000,
          duration: '2 weeks',
          skills: ['Docker', 'Jenkins', 'AWS'],
          posted: new Date('2023-10-14'),
          location: 'Remote',
          type: 'contract',
          experience: 'expert',
          image: 'assets/images/devops1.jpg'
        },
        {
          id: 10,
          title: 'Infrastructure as Code',
          description: 'Implement infrastructure using Terraform',
          price: 2200,
          duration: '3 weeks',
          skills: ['Terraform', 'AWS', 'Ansible'],
          posted: new Date('2023-10-01'),
          location: 'Remote',
          type: 'part-time',
          experience: 'intermediate',
          image: 'assets/images/devops2.jpg'
        },
        {
          id: 501,
          title: 'Container Orchestration',
          description: 'Set up and optimize Kubernetes cluster for microservices',
          price: 4500,
          duration: '4 weeks',
          skills: ['Docker', 'Helm', 'AWS EKS'],
          posted: new Date('2023-10-19'),
          location: 'Remote',
          type: 'contract',
          experience: 'expert',
          image: 'assets/images/devops3.jpg'
        },
      ]
    },
    'blockchain': {
      name: 'Blockchain Development',
      description: 'Build decentralized applications and smart contracts',
      projects: [
        {
          id: 601,
          title: 'NFT Marketplace',
          description: 'Develop a decentralized NFT marketplace with minting and trading features',
          price: 8500,
          duration: '8 weeks',
          skills: ['Solidity', 'Ethereum', 'Web3.js', 'IPFS'],
          posted: new Date('2023-10-25'),
          location: 'Remote',
          type: 'contract',
          experience: 'expert',
          image: 'assets/images/blockchain1.jpg'
        },
        {
          id: 602,
          title: 'DeFi Staking Platform',
          description: 'Create a decentralized finance staking platform with yield farming',
          price: 12000,
          duration: '10 weeks',
          skills: ['Solidity', 'React', 'Web3.js', 'Chainlink'],
          posted: new Date('2023-10-20'),
          location: 'Remote',
          type: 'full-time',
          experience: 'expert',
          image: 'assets/images/blockchain2.jpg'
        },
        {
          id: 603,
          title: 'Smart Contract Audit',
          description: 'Perform security audit and optimization of existing smart contracts',
          price: 5000,
          duration: '3 weeks',
          skills: ['Solidity', 'Security', 'Truffle', 'Hardhat'],
          posted: new Date('2023-10-18'),
          location: 'Remote',
          type: 'contract',
          experience: 'intermediate',
          image: 'assets/images/blockchain3.jpg'
        }
      ]
    }
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private imageService: ImageService
  ) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this.domainId = params.get('id');
      this.loadDomainData();
    });
  }

  loadDomainData() {
    this.isLoading = true;
    
    if (this.domainId && this.domainWorks[this.domainId]) {
      const domain = this.domainWorks[this.domainId];
      this.domainName = domain.name;
      this.domainDescription = domain.description;
      
      this.projects = domain.projects.map((project: Project, index: number) => ({
        ...project,
        image: this.imageService.getProjectImage(this.domainId || 'default', index)
      }));
    }
    this.isLoading = false;
  }

  navigateBack() {
    this.router.navigate(['/home']);
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  apply(project: Project): void {
    project.applied = true;
    console.log('Applied for project:', project.title);
    // Show a toast or notification that the application was successful
  }
}
