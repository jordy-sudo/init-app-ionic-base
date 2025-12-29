import { Injectable } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class HttpErrorService {
  getErrorMessage(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      if (error.status === 0) {
        return 'No fue posible conectarse al servidor.';
      }
      if (error.status >= 500) {
        return 'Error interno del servidor. Intenta más tarde.';
      }
      return error.error?.message || 'No se pudo completar la solicitud.';
    }

    return 'Ocurrió un error inesperado.';
  }
}
