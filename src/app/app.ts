import { Component, OnInit } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd, ActivatedRoute } from '@angular/router';
import { NavbarComponent } from './shared/navbar/navbar.component';
import { CommonModule } from '@angular/common';
import { filter, map } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet, 
    NavbarComponent,
    CommonModule
  ],
  template: `
    <app-navbar *ngIf="showNavbar"></app-navbar>
    <router-outlet (activate)="onRouteActivate($event)"></router-outlet>
  `,
  styles: []
})
export class App implements OnInit {
  title = 'Praxis';
  showNavbar = false; // Start with navbar hidden

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) {}

  ngOnInit() {
    // Subscribe to route changes
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      map(() => this.activatedRoute),
      map(route => {
        while (route.firstChild) route = route.firstChild;
        return route;
      })
    ).subscribe(route => {
      // Check if the current route has hideNavbar set to true
      this.showNavbar = !(route.snapshot.data['hideNavbar'] === true);
    });
  }

  onRouteActivate(component: any) {
    // Additional check when route is activated
    const hideNavbar = this.activatedRoute.snapshot.firstChild?.data['hideNavbar'];
    this.showNavbar = !hideNavbar;
  }
}
