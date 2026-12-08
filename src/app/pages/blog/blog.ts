import { Component } from '@angular/core';
import { blog } from '../../data/blog.data';
@Component({selector:'app-blog-page',standalone:true,templateUrl:'./blog.html',styleUrl:'./blog.scss'})
export class BlogPage { readonly articles=blog; }