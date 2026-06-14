import { Injectable } from '@angular/core';
import { StudyData } from '../models/study-data';

@Injectable({
    providedIn: 'root'
})
export class StudyService {
    uploadedFileName = '';
    studyData: StudyData = {
        fileName: '',
        file: undefined,
        extractedText: '' as string,
        notes: [],
        quizQuestions: []
    };
}
