import { Component, inject } from '@angular/core';
import { LangService } from '../../core/state/lang.service';

const UI = {
  en: {
    eyebrow: 'About me',
    title: 'Hands-on operator, systems thinker',
    p1: 'I’m a 3rd-year student at the University of Economics and Law (UEL), VNU-HCM, with a cumulative GPA of 8.45/10. Along the way, I found myself drawn to two areas that seem different but actually reinforce each other: hands-on operations — how an e-commerce platform or an online retail channel runs, attracts and keeps customers; and systems thinking — how to analyze business processes, design workflows and user experiences so a digital product actually solves the right problem.',
    p2: 'Most of my platform-ops projects come with solid business analysis documentation (use cases, ERDs, BPMN, wireframes) — that’s why I position myself as a platform operator with a systems mindset, rather than splitting the two into separate identities.',
    school: 'School',
    schoolValue: 'University of Economics and Law, VNU-HCM',
    major: 'Major',
    majorValue: 'E-commerce – Faculty of Information Systems',
    year: 'Year',
    yearValue: '3rd-year student',
    gpa: 'GPA',
    email: 'Email',
    phone: 'Phone',
  },
  vi: {
    eyebrow: 'Về tôi',
    title: 'Vận hành thực chiến, tư duy hệ thống',
    p1: 'Mình hiện là sinh viên năm 3 tại Đại học Kinh tế - Luật, ĐHQG TP.HCM, với GPA tích lũy 8.45/10. Trong quá trình học, mình nhận ra bản thân bị cuốn hút bởi hai mảng tưởng chừng khác biệt nhưng thực chất bổ trợ chặt chẽ cho nhau: một bên là vận hành thực chiến — cách một sàn thương mại điện tử hay một kênh bán lẻ trực tuyến vận hành, thu hút và giữ chân khách hàng; một bên là tư duy hệ thống — cách phân tích nghiệp vụ, thiết kế quy trình và trải nghiệm người dùng để sản phẩm số thực sự giải quyết đúng vấn đề.',
    p2: 'Phần lớn các dự án vận hành sàn của mình đều đi kèm tài liệu phân tích nghiệp vụ bài bản (use case, ERD, BPMN, wireframe) — đó là lý do mình định vị bản thân là người vận hành sàn có tư duy hệ thống, chứ không tách rời hai hướng thành hai con người khác nhau.',
    school: 'Trường',
    schoolValue: 'Đại học Kinh tế - Luật, ĐHQG TP.HCM',
    major: 'Ngành',
    majorValue: 'Thương mại điện tử – Khoa Hệ thống thông tin',
    year: 'Năm học',
    yearValue: 'Sinh viên năm 3',
    gpa: 'GPA',
    email: 'Email',
    phone: 'Điện thoại',
  },
};

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  private readonly langService = inject(LangService);
  readonly lang = this.langService.lang;

  ui(): (typeof UI)['en'] {
    return UI[this.lang()];
  }
}
