import { Component, Input } from '@angular/core';
import { IonIcon } from '@ionic/angular/standalone';

@Component({
  selector: 'app-empty-state',
  templateUrl: './app-empty-state.component.html',
  styleUrls: ['./app-empty-state.component.scss'],
  standalone: true,
  imports: [IonIcon],
})
export class AppEmptyStateComponent {
  @Input() title = 'Sin datos';
  @Input() description = 'No hay información para mostrar.';
  @Input() icon = 'alert-circle-outline';
}
