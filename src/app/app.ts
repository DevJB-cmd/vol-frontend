import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Dashbord} from './pages/dashbord/dashbord';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Dashbord],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('vol-frontend');
}
