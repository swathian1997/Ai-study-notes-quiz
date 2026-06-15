import { Component } from '@angular/core';
import { StudyService } from '../services/study';

@Component({
  selector: 'app-quiz',
  imports: [],
  templateUrl: './quiz.html',
  styleUrl: './quiz.css',
  standalone: true
})
export class Quiz {
  constructor(public studyService: StudyService) {}

  questions:string[] =[];
  generateQuiz() {
    this.questions=[
      
    ];
  }
}
