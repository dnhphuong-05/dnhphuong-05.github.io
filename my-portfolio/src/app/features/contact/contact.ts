import { Component, inject } from '@angular/core';
import { LangService } from '../../core/state/lang.service';

const UI = {
  en: {
    eyebrow: 'Contact',
    title: 'Let’s connect',
    text: 'I’m always happy to talk about internships, collaborations, or just a chat about running online platforms and designing digital experiences. Don’t hesitate to reach out!',
    email: 'Email me',
    note: 'thanks for stopping by my page 🧡',
  },
  vi: {
    eyebrow: 'Liên hệ',
    title: 'Kết nối với mình',
    text: 'Mình luôn sẵn sàng trao đổi về các cơ hội thực tập, dự án hợp tác hoặc đơn giản là một cuộc trò chuyện về vận hành sàn thương mại và thiết kế trải nghiệm số. Đừng ngần ngại liên hệ nhé!',
    email: 'Gửi email cho mình',
    note: 'cảm ơn bạn đã ghé qua trang của mình 🧡',
  },
};

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  private readonly langService = inject(LangService);
  readonly lang = this.langService.lang;

  ui(): (typeof UI)['en'] {
    return UI[this.lang()];
  }
}
