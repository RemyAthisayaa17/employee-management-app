import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Notification } from './shared/notification/notification';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Notification],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}