import { Component, Inject } from '@angular/core';
import { StudyService } from '../services/study';
import { PdfService } from '../services/pdf';



@Component({
  selector: 'app-upload',
  imports: [  ],
  providers: [StudyService, PdfService],
  templateUrl: './upload.html',
  styleUrls: ['./upload.css'],
  standalone: true
})
export class Upload {
  constructor(
    @Inject(StudyService) public studyService: StudyService,
    @Inject(PdfService) private pdfService: PdfService
  ) {}
  selectedFileName = '';

  onFileSelected(event: Event) {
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
    // console.log('Extracted text:', text);
  }


}
