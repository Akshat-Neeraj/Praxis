import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-about',
  templateUrl: './about.page.html',
  styleUrls: ['./about.page.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class AboutPage {
  aboutText = 'Praxis is a platform that connects students with real-world projects to gain hands-on experience.';
  
  mission = 'Our mission is to bridge the gap between academic learning and professional experience.';
  
  contactInfo = {
    email: 'contact@praxis.com',
    phone: '+1 (555) 123-4567',
    address: '123 Learning St, Education City, 10001'
  };
}
