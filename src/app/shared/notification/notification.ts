
import {
  Component,
  OnInit,
  OnDestroy,
  ChangeDetectorRef
} from '@angular/core';

import { Subscription } from 'rxjs';

import {
  NotificationService,
  NotificationMessage
} from '../services/notification';

@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [],
  templateUrl: './notification.html',
  styleUrl: './notification.css'
})
export class Notification implements OnInit, OnDestroy {

  notification: NotificationMessage | null = null;

  private notificationSubscription?: Subscription;
  private dismissTimer?: ReturnType<typeof setTimeout>;

  constructor(
    private notificationService: NotificationService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.notificationSubscription =
      this.notificationService.notification$.subscribe(message => {

        console.log('Notification received:', message);

        this.notification = message;

        this.cdr.detectChanges();

        this.clearDismissTimer();

        this.dismissTimer = setTimeout(() => {
          this.closeNotification();
        }, 4000);

      });
  }

  closeNotification(): void {
    this.notification = null;
    this.clearDismissTimer();
    this.cdr.detectChanges();
  }

  private clearDismissTimer(): void {
    if (this.dismissTimer) {
      clearTimeout(this.dismissTimer);
      this.dismissTimer = undefined;
    }
  }

  ngOnDestroy(): void {
    this.notificationSubscription?.unsubscribe();
    this.clearDismissTimer();
  }
}
