import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TopbarComponent } from './topbar/topbar';
import { NavComponent } from './nav/nav'
@Component({
  selector: 'app-root',
  imports: [TopbarComponent,RouterOutlet,NavComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('anilsoftwae-technologies');
}
