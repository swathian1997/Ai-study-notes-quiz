import { Component, signal } from '@angular/core';

import { Navbar } from './navbar/navbar';
import { Upload } from './upload/upload';
import { Notes } from './notes/notes';
import { Quiz } from './quiz/quiz';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ Navbar, Upload, Notes, Quiz],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ai-study-notes');
}
