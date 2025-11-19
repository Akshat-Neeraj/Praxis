import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="auth-container">
      <div class="auth-card">
        <div class="auth-header">
          <div class="logo">Praxis</div>
          <h2>Sign In</h2>
        </div>
        
        <form (ngSubmit)="onLogin(loginForm)" #loginForm="ngForm" class="auth-form">
          <div class="form-group" [class.error]="emailInvalid && loginForm.submitted">
            <label for="email">Email Address</label>
            <div class="input-container">
              <input 
                id="email"
                type="email" 
                [(ngModel)]="email" 
                name="email" 
                placeholder="Enter your email" 
                required
                email
                (input)="validateEmail($event)"
                [class.error-input]="emailInvalid && loginForm.submitted">
            </div>
            <div class="error-message" *ngIf="emailInvalid && loginForm.submitted">
              Please enter a valid email address
            </div>
          </div>
          
          <div class="form-group" [class.error]="passwordInvalid && loginForm.submitted">
            <div class="label-container">
              <label for="password">Password</label>
              <a class="forgot-password" (click)="onForgotPassword()">Forgot password?</a>
            </div>
            <div class="input-container">
              <input 
                id="password"
                [type]="showPassword ? 'text' : 'password'" 
                [(ngModel)]="password" 
                name="password" 
                placeholder="Enter your password" 
                required
                minlength="6"
                [class.error-input]="passwordInvalid && loginForm.submitted">
              <span class="toggle-password" (click)="togglePassword()" [class.active]="showPassword">
                {{ showPassword ? '👁️' : '👁️‍🗨️' }}
              </span>
            </div>
            <div class="error-message" *ngIf="passwordInvalid && loginForm.submitted">
              Password must be at least 6 characters
            </div>
          </div>
          
          <button type="submit" class="btn-primary" [disabled]="isLoading">
            <span *ngIf="!isLoading">Sign In</span>
            <span *ngIf="isLoading" class="spinner"></span>
          </button>
          
        </form>
        
        <div class="auth-footer">
          Don't have an account? 
          <a (click)="goToSignup()" class="signup-link">Create account</a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Roboto:wght@400;500&display=swap');
    
    :host {
      display: block;
      font-family: 'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    }
    
    .auth-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      background: linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%);
      padding: 20px;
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
    
    .label-container {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .forgot-password {
      color: #0066cc;
      font-size: 0.85rem;
      text-decoration: none;
      cursor: pointer;
    }
    
    .forgot-password:hover {
      text-decoration: underline;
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
    
    .divider {
      display: flex;
      align-items: center;
      text-align: center;
      margin: 1.5rem 0;
      color: #999;
      font-size: 0.9rem;
    }
    
    .divider::before,
    .divider::after {
      content: '';
      flex: 1;
      border-bottom: 1px solid #e0e0e0;
    }
    
    .divider span {
      padding: 0 1rem;
    }
    
    
    .auth-footer {
      margin-top: 1.5rem;
      text-align: center;
      color: #666;
      font-size: 0.95rem;
    }
    
    .signup-link {
      color: #0066cc;
      font-weight: 500;
      text-decoration: none;
      margin-left: 4px;
      cursor: pointer;
    }
    
    .signup-link:hover {
      text-decoration: underline;
    }
  `]
})
export class LoginPage {
  email = '';
  password = '';
  showPassword = false;
  isLoading = false;
  emailInvalid = false;
  passwordInvalid = false;

  constructor(public router: Router) {}

  togglePassword() {
    this.showPassword = !this.showPassword;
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

  onLogin(form: NgForm) {
    this.emailInvalid = !this.email || !this.isValidEmail(this.email);
    this.passwordInvalid = !this.password || this.password.length < 6;
    
    if (form.valid && !this.emailInvalid && !this.passwordInvalid) {
      this.isLoading = true;
      
      // Simulate API call
      setTimeout(() => {
        this.isLoading = false;
        this.router.navigate(['/home']);
      }, 1500);
    }
  }

  onForgotPassword() {
    alert('Password reset link will be sent to your email if it exists in our system.');
  }


  goToSignup() {
    this.router.navigate(['/signup']);
  }
}
