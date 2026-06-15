import { Component } from '@angular/core';
import { StudyService } from '../services/study';
import { PdfService } from '../services/pdf';
import { ChangeDetectorRef } from '@angular/core';



@Component({
  selector: 'app-upload',
  imports: [  ],
  // providers: [ PdfService],
  templateUrl: './upload.html',
  styleUrls: ['./upload.css'],
  standalone: true
})
export class Upload {
  constructor(
    public studyService: StudyService,
    private pdfService: PdfService,
    private cdr: ChangeDetectorRef
  ) {
    console.log('Upload  StudyService:', this.studyService);
  }
  selectedFileName = '';

  async onFileSelected(event: Event) {
    const input =event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      this.selectedFileName = file.name;
      this.studyService.studyData.fileName = file.name;
      this.studyService.studyData.file = file;
     } 
    // else {
    //   this.selectedFileName = '';
    // 
    console.log('Selected file:', this.selectedFileName);
  }
  async extractPdfText(){
    const file = this.studyService.studyData.file;
    if(!file) return;
    const text = await this.pdfService.extractText(file);
    this.studyService.studyData.extractedText = text;

    // generatenotes immediatly
   const generatedNotes = this.studyService.generateNotes(text);
   console.log('Generated Notes:', generatedNotes);
   console.log('length:', this.studyService.studyData.notes.length);
   console.log('isArray:', Array.isArray(generatedNotes));

   this.studyService.studyData.notes = generatedNotes;

  //  this.studyService.studyData ={
  //   ...this.studyService.studyData
   
  //  };
   this.cdr.detectChanges();
   console.log('after uploads:', this.studyService.studyData.notes.length);
   alert('Notes generated' + this.studyService.studyData.notes.length);
    
    
    

    
    // window.location.reload();
    this.studyService.studyData.quizQuestions = this.studyService.generateQuiz(text);
  }


}
