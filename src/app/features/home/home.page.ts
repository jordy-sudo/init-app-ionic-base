import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { IonContent, IonItem, IonLabel, IonList, IonNote } from '@ionic/angular/standalone';
import { UsersApiClient } from '../../core/api-clients/users-api.client';
import { UserDto } from '../../core/models/user.model';
import { HttpErrorService } from '../../core/http/http-error.service';
import { AppHeaderComponent } from '../../shared/components/app-header/app-header.component';
import { AppLoadingComponent } from '../../shared/components/app-loading/app-loading.component';
import { AppEmptyStateComponent } from '../../shared/components/app-empty-state/app-empty-state.component';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    NgFor,
    NgIf,
    IonContent,
    IonList,
    IonItem,
    IonLabel,
    IonNote,
    AppHeaderComponent,
    AppLoadingComponent,
    AppEmptyStateComponent,
  ],
})
export class HomePage implements OnInit {
  users: UserDto[] = [];
  loading = true;
  errorMessage = '';

  constructor(private usersApi: UsersApiClient, private errorService: HttpErrorService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.errorMessage = '';

    this.usersApi.listUsers().subscribe({
      next: (users) => {
        this.users = users;
        this.loading = false;
      },
      error: (error) => {
        this.errorMessage = this.errorService.getErrorMessage(error);
        this.loading = false;
      },
    });
  }
}
