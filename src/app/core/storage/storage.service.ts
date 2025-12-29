import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';

@Injectable({
  providedIn: 'root',
})
export class StorageService {
  private storage?: Storage;

  constructor(private storageController: Storage) {}

  async init(): Promise<void> {
    this.storage = await this.storageController.create();
  }

  async get<T>(key: string): Promise<T | null> {
    return (await this.storage?.get(key)) ?? null;
  }

  async set<T>(key: string, value: T): Promise<void> {
    await this.storage?.set(key, value);
  }

  async remove(key: string): Promise<void> {
    await this.storage?.remove(key);
  }
}
