import { Component } from '@angular/core';
import { HeroSection } from './sections/hero-section/hero-section';
import { PracticeSection } from './sections/practice-section/practice-section';
import { CareSection } from './sections/care-section/care-section';
import { ContactSection } from './sections/contact-section/contact-section';
@Component({selector:'app-home',standalone:true,imports:[HeroSection,PracticeSection,CareSection,ContactSection],templateUrl:'./home.html',styleUrl:'./home.scss'})
export class Home {}