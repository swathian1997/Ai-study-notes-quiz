import { Injectable } from '@angular/core';
import { StudyData } from '../models/study-data';

@Injectable({
    providedIn: 'root'
})
export class StudyService {
    constructor() {
        console.log('StudyService initialized',Math.random());
    }
    uploadedFileName = '';
    studyData: StudyData = {
        fileName: '',
        file: undefined,
        extractedText: '' as string,
        notes: [],
        quizQuestions: []
    };
    generateNotes(text:string):string[]{
        return text
        .split('.')
        .map(note => note.trim())
        .filter(note => note.length > 20)
        .slice(0, 10);
    }
    generateQuiz(text: string): string[] {
     return text
    .split('\n')
    .filter(line => line.trim().length > 10)
    .slice(0, 5)
    .map((line, index) =>
      `Q${index + 1}: What is ${line.substring(0, 30)}?`
    );
}


}
