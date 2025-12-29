import { Injectable } from '@angular/core';
import { StorageService } from '../storage/storage.service';

export type ThemePreference = 'system' | 'light' | 'dark';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly preferenceKey = 'theme_preference';
  private mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

  constructor(private storageService: StorageService) {}

  async initialize(): Promise<void> {
    const preference = await this.getStoredPreference();
    this.applyTheme(preference);

    this.mediaQuery.addEventListener('change', () => {
      void this.handleSystemChange();
    });
  }

  async setPreference(preference: ThemePreference): Promise<void> {
    await this.storageService.set(this.preferenceKey, preference);
    this.applyTheme(preference);
  }

  async getPreference(): Promise<ThemePreference> {
    return this.getStoredPreference();
  }

  private async handleSystemChange(): Promise<void> {
    const preference = await this.getStoredPreference();
    if (preference === 'system') {
      this.applyTheme(preference);
    }
  }

  private async getStoredPreference(): Promise<ThemePreference> {
    return (await this.storageService.get<ThemePreference>(this.preferenceKey)) ?? 'system';
  }

  private applyTheme(preference: ThemePreference): void {
    const isDark = preference === 'dark' || (preference === 'system' && this.mediaQuery.matches);
    const body = document.body;
    body.classList.toggle('theme-dark', isDark);
    body.classList.toggle('theme-light', !isDark);
  }
}
