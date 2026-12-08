import { Component } from '@angular/core';
import { news } from '../../data/news.data';
@Component({selector:'app-news-page',standalone:true,templateUrl:'./news.html',styleUrl:'./news.scss'})
export class NewsPage { readonly articles=news; }