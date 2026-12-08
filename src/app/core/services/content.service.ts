import { Injectable } from '@angular/core';
import { doctors } from '../../data/doctors.data';
import { services } from '../../data/services.data';
import { faqs } from '../../data/faqs.data';
import { banners } from '../../data/banners.data';
@Injectable({ providedIn: 'root' })
export class ContentService {
 getDoctors() { return doctors; }
 getServices() { return services; }
 getFaqs() { return faqs; }
 getActiveBanners() { return banners.filter((banner) => banner.active); }
}