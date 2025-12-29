import { Component } from '@angular/core';
import { IonContent, IonItem, IonLabel } from '@ionic/angular/standalone';
import { AuthService } from '../../core/auth/auth.service';
import { AppHeaderComponent } from '../../shared/components/app-header/app-header.component';
import { AsyncPipe, NgIf } from '@angular/common';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: true,
  imports: [IonContent, IonItem, IonLabel, AppHeaderComponent, AsyncPipe, NgIf],
})
export class ProfilePage {
  user$ = this.authService.user$;

  constructor(private authService: AuthService) {}
}
