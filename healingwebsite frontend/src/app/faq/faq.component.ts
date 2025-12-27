import { Component } from '@angular/core';

@Component({
  selector: 'app-faq',
  templateUrl: './faq.component.html',
  styleUrls: ['./faq.component.css']
})
export class FaqComponent {
faqs = [
  {
    question: 'What should I expect during my first session?',
    answer: 'You will experience deep relaxation, sound healing, and guided energy work.',
    open: false
  },
  {
    question: 'How many sessions will I need?',
    answer: 'It depends on your goals. Some feel change in one session, others take multiple.',
    open: false
  },
  {
    question: 'Is sound healing safe for everyone?',
    answer: 'Yes, sound healing is gentle and safe for most people.',
    open: false
  },
  {
    question: 'Can sound healing help with specific health conditions?',
    answer: 'It helps reduce stress, anxiety, and supports emotional well-being.',
    open: false
  }
];

toggleFaq(index: number) {
  this.faqs[index].open = !this.faqs[index].open;
}
}
