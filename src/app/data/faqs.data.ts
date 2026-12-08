import { Faq } from '../models/faq.model';
export const faqs: Faq[] = [
 { id: 'appointments', category: 'appointments', question: 'How do I make an appointment?', answer: 'Appointment booking details will be published once confirmed by the practice. Please use the confirmed practice contact channels when they become available.' },
 { id: 'hours', category: 'practice', question: 'When is the practice open?', answer: 'Opening hours have not yet been confirmed. Please check back for verified operating times.' },
 { id: 'services', category: 'services', question: 'Which services are available?', answer: 'The practice service list is being confirmed. Only services approved by the practice will be listed here.' },
 { id: 'emergency', category: 'practice', question: 'Can I use this website for an emergency?', answer: 'No. This website is not monitored for emergencies. If you need urgent medical assistance, contact local emergency services or go to the nearest emergency department.' },
 { id: 'privacy', category: 'privacy', question: 'Can I send medical records through the website?', answer: 'Do not submit medical records or sensitive health information through general website forms. Use a secure channel provided directly by the practice.' }
];