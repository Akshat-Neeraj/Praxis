import { Routes } from '@angular/router';
import { LoginPage } from './pages/login/login.page';
import { HomePage } from './pages/home/home.page';
import { AboutPage } from './pages/about/about.page';
import { ContactPage } from './pages/contact/contact.page';
import { HistoryPage } from './pages/history/history.page';
import { SignupPage } from './pages/signup/signup.page';
import { DomainDetailPage } from './pages/domain-detail/domain-detail.page';

export const routes: Routes = [
  { 
    path: '', 
    redirectTo: '/login', 
    pathMatch: 'full' 
  },
  { 
    path: 'login', 
    component: LoginPage,
    data: { hideNavbar: true }
  },
  { 
    path: 'signup', 
    component: SignupPage,
    data: { hideNavbar: true }
  },
  { 
    path: 'home', 
    component: HomePage 
  },
  { 
    path: 'about', 
    component: AboutPage 
  },
  { 
    path: 'contact', 
    component: ContactPage 
  },
  { 
    path: 'history', 
    component: HistoryPage 
  },
  { 
    path: 'domain/:id', 
    component: DomainDetailPage 
  },
  { 
    path: '**', 
    redirectTo: '/login' // Redirect to login for any unknown routes
  }
];
