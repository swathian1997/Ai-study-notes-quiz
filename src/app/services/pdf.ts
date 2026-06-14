import { Injectable } from '@angular/core';
import *as pdfjsLib from 'pdfjs-dist';


(pdfjsLib as any).GlobalWorkerOptions.workerSrc =
 'https://unpkg.com/pdfjs-dist@6.0.227/build/pdf.worker.min.mjs';


@Injectable({
    providedIn: 'root'
})
export class PdfService {
    async extractText(File:File):Promise<string>{
        const arrayBuffer = await File.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({data:arrayBuffer}).promise;
        let fulltext = '';
        for(let pageNum = 1;pageNum<=pdf.numPages; pageNum++){
            const page = await pdf.getPage(pageNum);
            const textContent = await page.getTextContent();
            const pageText = textContent.items.map((item:any) => item.str).join(' ');
            fulltext += pageText + '\n';
        }
        return fulltext;
    }}
