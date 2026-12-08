import { Component, inject } from '@angular/core';
import { ContentService } from '../../../../core/services/content.service';
@Component({selector:'app-faq-section',standalone:true,templateUrl:'./faq-section.html',styleUrl:'./faq-section.scss'})
export class FaqSection { private readonly content=inject(ContentService); readonly faqs=this.content.getFaqs(); }