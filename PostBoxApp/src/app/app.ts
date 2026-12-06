import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SearchPostBox } from './search-post-box/search-post-box';
import { Header } from './header/header';
import { PostBoxResult } from './post-box-result/post-box-result';

@Component({
  imports: [SearchPostBox,Header,PostBoxResult],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('PostBoxApp');
}
