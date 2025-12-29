import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonButton,
  IonContent,
  IonInput,
  IonItem,
  IonLabel,
  IonText,
  IonIcon,
  IonSpinner,
  IonNote,
} from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import {
  mailOutline,
  lockClosedOutline,
  eyeOutline,
  eyeOffOutline,
  alertCircleOutline,
} from 'ionicons/icons';

import { AuthService } from '../../../core/auth/auth.service';
import { AppHeaderComponent } from '../../../shared/components/app-header/app-header.component';
import { AppCardComponent } from '../../../shared/components/app-card/app-card.component';
import { AppLoadingComponent } from '../../../shared/components/app-loading/app-loading.component';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,

    IonContent,
    IonItem,
    IonLabel,
    IonInput,
    IonButton,
    IonText,
    IonIcon,
    IonSpinner,
    IonNote,

    AppHeaderComponent,
    AppCardComponent,
    AppLoadingComponent, 
  ],
})
export class LoginPage {
  errorMessage: string | null = null;
  loading = false;
  showPassword = false;

  form = this.formBuilder.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.registerIcons();
  }

  private registerIcons(): void {
    addIcons({
      'mail-outline': mailOutline,
      'lock-closed-outline': lockClosedOutline,
      'eye-outline': eyeOutline,
      'eye-off-outline': eyeOffOutline,
      'alert-circle-outline': alertCircleOutline,
    });
  }

  async submit(): Promise<void> {
    if (this.loading) return;

    this.errorMessage = null;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.errorMessage = 'Completa los datos para continuar.';
      return;
    }

    const { email, password } = this.form.getRawValue();

    this.loading = true;
    try {
      const success = await this.authService.login(email, password);

      if (!success) {
        this.errorMessage = 'Credenciales inválidas.';
        return;
      }

      await this.router.navigateByUrl('/app/home', { replaceUrl: true });
    } catch (err: any) {
      this.errorMessage = err?.message ?? 'Ocurrió un error al iniciar sesión.';
    } finally {
      this.loading = false;
    }
  }
}
