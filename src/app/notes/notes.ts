import { Component, Inject, OnInit } from '@angular/core';
import { StudyService } from '../services/study';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-notes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './notes.html',
  styleUrl: './notes.css',
  
})
export class Notes  {
  constructor(public studyService: StudyService) {
    // console.log('Notes service',this.studyService);
    // setInterval(() => {
    //   console.log("Notes Array:", this.studyService.studyData.notes, Array.isArray(this.studyService.studyData.notes));
    // }, 1000);
    
  }
    
  
 
  // ngOnInit(): void {
  //   setTimeout(() =>{
  //     console.log('after 5sec ', this.studyService.studyData.notes.length);
  //   }, 5000)
  // }
  get notes(): string[] {
    // console.log('Notes service',this.studyService.studyData.notes.length);
    return this.studyService.studyData.notes;
  }

  // generateNotes() {
  //   const text = this.studyService.studyData.extractedText;
  //   this.studyService.studyData.notes = text
  //   .split('\n')
  //   .map(line => line.trim())
  //   .filter(line => line.length > 5)
  //   .slice(0, 10);
    
    
  // }
  
}
