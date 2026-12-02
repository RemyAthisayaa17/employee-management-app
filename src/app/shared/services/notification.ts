import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

export interface NotificationMessage {
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
}

@Injectable({
  providedIn: 'root',
})
export class NotificationService {

  private notificationSubject = new Subject<NotificationMessage>();

  notification$ = this.notificationSubject.asObservable();

  success(message: string) {
    this.notificationSubject.next({ type: 'success', message });
  }

  error(message: string) {
    this.notificationSubject.next({ type: 'error', message });
  }

  warning(message: string) {
    this.notificationSubject.next({ type: 'warning', message });
  }

  info(message: string) {
    this.notificationSubject.next({ type: 'info', message });
  }
}