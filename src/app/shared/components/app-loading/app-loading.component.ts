import { Component, Input } from '@angular/core';
import { IonSpinner } from '@ionic/angular/standalone';

@Component({
  selector: 'app-loading',
  templateUrl: './app-loading.component.html',
  styleUrls: ['./app-loading.component.scss'],
  standalone: true,
  imports: [IonSpinner],
})
export class AppLoadingComponent {
  @Input() message = 'Cargando...';
}
