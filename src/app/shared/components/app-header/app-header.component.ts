import { Component, Input } from '@angular/core';
import { NgIf } from '@angular/common';
import { IonBackButton, IonButtons, IonHeader, IonMenuButton, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-header',
  templateUrl: './app-header.component.html',
  styleUrls: ['./app-header.component.scss'],
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonButtons, IonMenuButton, IonBackButton],
})
export class AppHeaderComponent {
  @Input() title = '';
  @Input() showMenu = false;
  @Input() showBack = false;
}
