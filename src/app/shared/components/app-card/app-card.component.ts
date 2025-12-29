import { Component, Input } from '@angular/core';
import { NgIf } from '@angular/common';
import { IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle } from '@ionic/angular/standalone';

@Component({
  selector: 'app-card',
  templateUrl: './app-card.component.html',
  styleUrls: ['./app-card.component.scss'],
  standalone: true,
  imports: [NgIf, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent],
})
export class AppCardComponent {
  @Input() title = '';
  @Input() subtitle = '';
}
