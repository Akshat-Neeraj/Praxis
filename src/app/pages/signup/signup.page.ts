import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="auth-container">
      <div class="auth-card">
        <div class="auth-header">
          <div class="logo">Praxis</div>
          <h2>Create Account</h2>
        </div>
        
        <form (ngSubmit)="onSignup(signupForm)" #signupForm="ngForm" class="auth-form">
          <div class="form-group" [class.error]="nameInvalid && signupForm.submitted">
            <label for="name">Full Name</label>
            <div class="input-container">
              <input 
                id="name"
                type="text" 
                [(ngModel)]="userData.name" 
                name="name" 
                placeholder="Enter your full name" 
                required>
            </div>
            <div class="error-message" *ngIf="nameInvalid && signupForm.submitted">
              Please enter your name
            </div>
          </div>
          
          <div class="form-group" [class.error]="emailInvalid && signupForm.submitted">
            <label for="email">Email Address</label>
            <div class="input-container">
              <input 
                id="email"
                type="email" 
                [(ngModel)]="userData.email" 
                name="email" 
                placeholder="Enter your email" 
                required
                email
                (input)="validateEmail($event)">
            </div>
            <div class="error-message" *ngIf="emailInvalid && signupForm.submitted">
              Please enter a valid email address
            </div>
          </div>
          
          <div class="form-group" [class.error]="passwordInvalid && signupForm.submitted">
            <label for="password">Password</label>
            <div class="input-container">
              <input 
                id="password"
                [type]="showPassword ? 'text' : 'password'" 
                [(ngModel)]="userData.password" 
                name="password" 
                placeholder="Create a password" 
                required
                minlength="6">
              <span class="toggle-password" (click)="togglePassword()" [class.active]="showPassword">
                {{ showPassword ? '👁️' : '👁️‍🗨️' }}
              </span>
            </div>
            <div class="hint" *ngIf="!passwordInvalid || !signupForm.submitted">
              Must be at least 6 characters
            </div>
            <div class="error-message" *ngIf="passwordInvalid && signupForm.submitted">
              Password must be at least 6 characters
            </div>
          </div>
          
          <div class="form-group" [class.error]="confirmPasswordInvalid && signupForm.submitted">
            <label for="confirmPassword">Confirm Password</label>
            <div class="input-container">
              <input 
                id="confirmPassword"
                [type]="showConfirmPassword ? 'text' : 'password'" 
                [(ngModel)]="confirmPassword" 
                name="confirmPassword" 
                placeholder="Confirm your password" 
                required>
              <span class="toggle-password" (click)="toggleConfirmPassword()" [class.active]="showConfirmPassword">
                {{ showConfirmPassword ? '👁️' : '👁️‍🗨️' }}
              </span>
            </div>
            <div class="error-message" *ngIf="confirmPasswordInvalid && signupForm.submitted">
              Passwords do not match
            </div>
          </div>
          
          <button type="submit" class="btn-primary" [disabled]="isLoading">
            <span *ngIf="!isLoading">Create Account</span>
            <span *ngIf="isLoading" class="spinner"></span>
          </button>
        </form>
        
        <div class="auth-footer">
          Already have an account? 
          <a (click)="goToLogin()" class="login-link">Sign in</a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Roboto:wght@400;500&display=swap');
    
    :host {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 100vh;
      overflow: hidden;
      margin: 0;
      padding: 0;
      font-family: 'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    }
    
    .auth-container {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 100%;
      height: 100%;
      background: linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%);
      padding: 20px;
      box-sizing: border-box;
    }
    
    .auth-card {
      background: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
      width: 100%;
      max-width: 400px;
      box-sizing: border-box;
    }
    
    .auth-header {
      text-align: center;
      margin-bottom: 2rem;
    }
    
    .logo {
      font-size: 1.5rem;
      font-weight: 500;
      color: #0066cc;
      margin-bottom: 1rem;
      text-align: center;
    }
    
    h2 {
      color: #1a1a1a;
      font-size: 1.3rem;
      font-weight: 500;
      margin: 0.5rem 0 1rem;
    }
    
    
    .form-group {
      margin-bottom: 1.5rem;
      position: relative;
    }
    
    .form-group label {
      display: block;
      margin-bottom: 0.5rem;
      font-size: 0.9rem;
      font-weight: 500;
      color: #333;
    }
    
    .input-container {
      position: relative;
      display: flex;
      align-items: center;
    }
    
    
    input {
      width: 100%;
      padding: 12px;
      border: 1px solid #e0e0e0;
      border-radius: 8px;
      font-size: 0.95rem;
      box-sizing: border-box;
      transition: all 0.2s ease;
      background-color: #f9fafb;
    }
    
    input:focus {
      outline: none;
      border-color: #0066cc;
      box-shadow: 0 0 0 3px rgba(0, 102, 204, 0.1);
      background-color: white;
    }
    
    .error-input {
      border-color: #ef4444 !important;
    }
    
    .error-message {
      color: #ef4444;
      font-size: 0.8rem;
      margin-top: 0.5rem;
    }
    
    .hint {
      color: #6b7280;
      font-size: 0.8rem;
      margin-top: 0.25rem;
    }
    
    .toggle-password {
      position: absolute;
      right: 12px;
      cursor: pointer;
      user-select: none;
      color: #999;
      padding: 4px;
      border-radius: 4px;
      transition: all 0.2s ease;
    }
    
    .toggle-password:hover {
      background-color: #f0f0f0;
    }
    
    .toggle-password.active {
      color: #0066cc;
    }
    
    .btn-primary {
      width: 100%;
      padding: 14px;
      background-color: #0066cc;
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 1rem;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s ease;
      margin-top: 0.5rem;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 46px;
    }
    
    .btn-primary:hover:not(:disabled) {
      background-color: #0052a3;
      transform: translateY(-1px);
    }
    
    .btn-primary:disabled {
      background-color: #b3d1ff;
      cursor: not-allowed;
    }
    
    .spinner {
      width: 20px;
      height: 20px;
      border: 3px solid rgba(255, 255, 255, 0.3);
      border-radius: 50%;
      border-top-color: white;
      animation: spin 1s ease-in-out infinite;
    }
    
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    
    .auth-footer {
      margin-top: 1.5rem;
      text-align: center;
      color: #666;
      font-size: 0.95rem;
    }
    
    .login-link {
      color: #0066cc;
      font-weight: 500;
      text-decoration: none;
      margin-left: 4px;
      cursor: pointer;
    }
    
    .login-link:hover {
      text-decoration: underline;
    }
  `]
})
export class SignupPage {
  userData = {
    name: '',
    email: '',
    password: ''
  };
  confirmPassword = '';
  showPassword = false;
  showConfirmPassword = false;
  isLoading = false;
  nameInvalid = false;
  emailInvalid = false;
  passwordInvalid = false;
  confirmPasswordInvalid = false;

  constructor(private router: Router) {}

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPassword() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  validateEmail(event: Event) {
    const input = event.target as HTMLInputElement;
    const email = input.value;
    this.emailInvalid = email.includes('@') ? !this.isValidEmail(email) : false;
  }

  isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  onSignup(form: NgForm) {
    this.nameInvalid = !this.userData.name.trim();
    this.emailInvalid = !this.userData.email || !this.isValidEmail(this.userData.email);
    this.passwordInvalid = !this.userData.password || this.userData.password.length < 6;
    this.confirmPasswordInvalid = this.userData.password !== this.confirmPassword;
    
    if (form.valid && !this.nameInvalid && !this.emailInvalid && !this.passwordInvalid && !this.confirmPasswordInvalid) {
      this.isLoading = true;
      
      setTimeout(() => {
        this.isLoading = false;
        alert('Account created successfully!');
        this.router.navigate(['/login']);
      }, 1500);
    }
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}
