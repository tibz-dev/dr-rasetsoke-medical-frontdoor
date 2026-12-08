import { Component } from '@angular/core';
import { HeroSection } from './sections/hero-section/hero-section';
import { BannerSection } from './sections/banner-section/banner-section';
import { PracticeSection } from './sections/practice-section/practice-section';
import { CareSection } from './sections/care-section/care-section';
import { TeamSection } from './sections/team-section/team-section';
import { FaqSection } from './sections/faq-section/faq-section';
import { ContactSection } from './sections/contact-section/contact-section';
@Component({selector:'app-home',standalone:true,imports:[HeroSection,BannerSection,PracticeSection,CareSection,TeamSection,FaqSection,ContactSection],templateUrl:'./home.html',styleUrl:'./home.scss'})
export class Home {}