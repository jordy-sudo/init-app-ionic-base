import { Component } from '@angular/core';
import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import {
  IonContent,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonListHeader,
  IonMenu,
  IonMenuToggle,
  IonRouterOutlet,
  IonSplitPane,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  homeOutline,
  personCircleOutline,
  settingsOutline,
  logOutOutline,
  alertCircleOutline,
  peopleCircleOutline,
} from 'ionicons/icons';
import { AuthService } from '../../core/auth/auth.service';

interface AppRoute {
  title: string;
  url: string;
  icon: string;
}

@Component({
  selector: 'app-shell',
  templateUrl: './app-shell.component.html',
  styleUrls: ['./app-shell.component.scss'],
  standalone: true,
  imports: [
    NgFor,
    NgIf,
    AsyncPipe,
    RouterLink,
    RouterLinkActive,
    IonSplitPane,
    IonMenu,
    IonContent,
    IonList,
    IonListHeader,
    IonMenuToggle,
    IonItem,
    IonIcon,
    IonLabel,
    IonRouterOutlet,
  ],
})
export class AppShellComponent {
  user$ = this.authService.user$;

  appRoutes: AppRoute[] = [
    { title: 'Inicio', url: '/app/home', icon: 'home-outline' },
    { title: 'Perfil', url: '/app/profile', icon: 'person-circle-outline' },
    { title: 'Settings', url: '/app/settings', icon: 'settings-outline' },
  ];

  constructor(private authService: AuthService, private router: Router) {
    addIcons({
      homeOutline,
      personCircleOutline,
      settingsOutline,
      logOutOutline,
      alertCircleOutline,
      peopleCircleOutline,
    });
  }

  async logout(): Promise<void> {
    await this.authService.logout();
    void this.router.navigate(['/auth/login']);
  }
}
