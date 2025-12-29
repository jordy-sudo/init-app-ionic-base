import { Component, OnInit } from '@angular/core';
import { NgIf } from '@angular/common';
import {
  IonContent,
  IonItem,
  IonLabel,
  IonSelect,
  IonSelectOption,
  IonText,
} from '@ionic/angular/standalone';
import { ThemeService, ThemePreference } from '../../core/theme/theme.service';
import { AppHeaderComponent } from '../../shared/components/app-header/app-header.component';
import { AppCardComponent } from '../../shared/components/app-card/app-card.component';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
  standalone: true,
  imports: [
    NgIf,
    IonContent,
    IonItem,
    IonLabel,
    IonSelect,
    IonSelectOption,
    IonText,
    AppHeaderComponent,
    AppCardComponent,
  ],
})
export class SettingsPage implements OnInit {
  preference: ThemePreference = 'system';

  constructor(private themeService: ThemeService) {}

  async ngOnInit(): Promise<void> {
    this.preference = await this.themeService.getPreference();
  }

  async onThemeChange(value: ThemePreference): Promise<void> {
    this.preference = value;
    await this.themeService.setPreference(value);
  }
}
