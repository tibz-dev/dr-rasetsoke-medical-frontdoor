import { Component } from '@angular/core';
@Component({selector:'app-site-header',standalone:true,templateUrl:'./site-header.html',styleUrl:'./site-header.scss'})
export class SiteHeader { menuOpen=false; toggleMenu():void{this.menuOpen=!this.menuOpen;} closeMenu():void{this.menuOpen=false;} }