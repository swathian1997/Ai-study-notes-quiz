import { Component } from '@angular/core';

@Component({
  selector: 'app-quiz',
  imports: [],
  templateUrl: './quiz.html',
  styleUrl: './quiz.css',
  standalone: true
})
export class Quiz {

  questions:string[] =[];
  generateQuiz() {
    this.questions=[
      
    ];
  }
}
