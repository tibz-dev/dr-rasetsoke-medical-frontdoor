import { Component, inject } from '@angular/core';
import { ContentService } from '../../core/services/content.service';
@Component({selector:'app-doctors-page',standalone:true,templateUrl:'./doctors.html',styleUrl:'./doctors.scss'})
export class DoctorsPage { private readonly content=inject(ContentService); readonly doctors=this.content.getDoctors(); }