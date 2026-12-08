import { Component, inject } from '@angular/core';
import { ContentService } from '../../../../core/services/content.service';
@Component({selector:'app-banner-section',standalone:true,templateUrl:'./banner-section.html',styleUrl:'./banner-section.scss'})
export class BannerSection { private readonly content=inject(ContentService); readonly banners=this.content.getActiveBanners(); }