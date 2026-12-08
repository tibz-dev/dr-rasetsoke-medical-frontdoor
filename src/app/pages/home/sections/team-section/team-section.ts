import { Component, inject } from '@angular/core';
import { ContentService } from '../../../../core/services/content.service';
@Component({selector:'app-team-section',standalone:true,templateUrl:'./team-section.html',styleUrl:'./team-section.scss'})
export class TeamSection { private readonly content=inject(ContentService); readonly doctors=this.content.getDoctors(); }