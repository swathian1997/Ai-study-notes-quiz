import { Component, Inject } from '@angular/core';
import { StudyService } from '../services/study';

@Component({
  selector: 'app-notes',
  imports: [ ],
  templateUrl: './notes.html',
  styleUrl: './notes.css',
  standalone: true
})
export class Notes {
  constructor(@Inject(StudyService) public studyService: StudyService) {}
  notes: string[] = [];

  generateNotes() {
    const text = this.studyService.studyData.extractedText;
    this.notes= text
    .split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 5)
    .slice(0, 10);
    this.studyService.studyData.notes = this.notes;
    console.log('Generated notes:', this.notes);
  }
}
