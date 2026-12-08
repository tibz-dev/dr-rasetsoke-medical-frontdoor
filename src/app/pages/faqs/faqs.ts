import { Component, inject } from '@angular/core';
import { ContentService } from '../../core/services/content.service';
@Component({selector:'app-faqs-page',standalone:true,templateUrl:'./faqs.html',styleUrl:'./faqs.scss'})
export class FaqsPage { private readonly content=inject(ContentService); readonly faqs=this.content.getFaqs(); }