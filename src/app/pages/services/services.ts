import { Component, inject } from '@angular/core';
import { ContentService } from '../../core/services/content.service';
@Component({selector:'app-services-page',standalone:true,templateUrl:'./services.html',styleUrl:'./services.scss'})
export class ServicesPage { private readonly content=inject(ContentService); readonly services=this.content.getServices(); }