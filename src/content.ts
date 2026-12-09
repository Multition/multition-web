export type Language = 'vi' | 'en';

export const navigation = [
  ['#san-pham', 'product'],
  ['#cach-hoat-dong', 'workflow'],
  ['#faq', 'faq'],
] as const;

export const screenIds = ['competitions', 'team', 'profile', 'chat'] as const;
type ScreenId = typeof screenIds[number];

const vietnamese = {
  title: 'Multition | Tìm đồng đội cho cuộc thi',
  description: 'Khám phá cuộc thi, tìm đồng đội theo kỹ năng và lịch rảnh, rồi cùng lập đội trên Multition.',
  skip: 'Đến nội dung chính',
  backToTop: 'Về đầu trang',
  language: 'Ngôn ngữ',
  menu: 'Mở menu',
  closeMenu: 'Đóng menu',
  navigation: 'Điều hướng chính',
  footerNavigation: 'Điều hướng cuối trang',
  nav: { product: 'Tính năng', workflow: 'Cách hoạt động', faq: 'Câu hỏi' },
  prototype: 'Thử bản demo',
  productStatus: 'Bản mẫu tương tác · Ứng dụng đang phát triển',
  figma: 'Thiết kế Figma',
  audience: 'Nền tảng tìm đồng đội cho học sinh, sinh viên',
  heroTitle: 'Tìm đồng đội cho',
  heroAccent: 'cuộc thi tiếp theo.',
  heroDescription: 'Khám phá những cuộc thi bạn muốn tham gia. Tìm người hợp kỹ năng, lịch rảnh và mục tiêu để lập đội.',
  heroVisual: 'Các màn hình của ứng dụng Multition',
  interestsAlt: 'Màn hình chọn lĩnh vực cuộc thi quan tâm',
  homeAlt: 'Trang chủ Multition với hai tab Cuộc thi nổi bật và Bài tuyển hiện tại',
  disciplinesLabel: 'Lĩnh vực cuộc thi',
  disciplines: ['Công nghệ', 'Kinh doanh', 'Marketing', 'Thiết kế'],
  tourTitle: 'Từ chọn cuộc thi đến lập đội.',
  tourDescription: 'Các bài tuyển dễ trôi và thường thiếu thông tin. Multition gom cuộc thi, vị trí còn thiếu và hồ sơ để bạn biết nên liên hệ với ai.',
  tourNavigation: 'Khám phá tính năng',
  screenshotLanguage: 'Màn hình demo bằng tiếng Việt.',
  screens: {
    competitions: {
      name: 'Cuộc thi',
      title: 'Chọn cuộc thi đáng để thử sức.',
      description: 'Lướt qua các cuộc thi trong lĩnh vực bạn quan tâm. Xem ban tổ chức, thể lệ và thông tin mùa thi trước khi tìm đội.',
      alt: 'Kết quả tìm cuộc thi với hai tag Marketing và Online, mỗi tag có nút gỡ riêng',
    },
    team: {
      name: 'Tìm đội',
      title: 'Biết đội đang cần ai.',
      description: 'Xem đội còn thiếu vai trò nào, cần kỹ năng gì và dành bao nhiêu thời gian mỗi tuần. Ứng tuyển khi thấy mình phù hợp.',
      alt: 'Chi tiết bài tuyển UI/UX Designer của đội Nova',
    },
    profile: {
      name: 'Hồ sơ',
      title: 'Cho đồng đội thấy bạn đã làm gì.',
      description: 'Giới thiệu kỹ năng, lịch rảnh và dự án đã làm. Bạn có thể chọn chia sẻ CV khi gửi đơn để người tuyển hiểu rõ kinh nghiệm của bạn.',
      alt: 'Hồ sơ thành viên Multition với kỹ năng và dự án',
    },
    chat: {
      name: 'Trò chuyện',
      title: 'Trao đổi trước khi chốt đội.',
      description: 'Nhắn trực tiếp để bàn về vai trò, khung giờ và mục tiêu. Khi đã vào đội, tiếp tục phối hợp qua chat nhóm.',
      alt: 'Cuộc trò chuyện trực tiếp giữa hai thành viên Multition',
    },
  } satisfies Record<ScreenId, { name: string; title: string; description: string; alt: string }>,
  workflowTitle: 'Bạn đang ở bước nào?',
  paths: [
    { title: 'Mình đang tìm đội', description: 'Tìm cuộc thi bạn muốn tham gia, xem đội nào đang thiếu vai trò phù hợp rồi gửi ứng tuyển.', href: '#tinh-nang-team', action: 'Xem cách tìm đội' },
    { title: 'Đội mình đang tìm người', description: 'Đăng vị trí còn thiếu và mức cam kết. Xem hồ sơ của những người đã ứng tuyển rồi duyệt ứng viên phù hợp.', href: '#tinh-nang-profile', action: 'Xem hồ sơ mẫu' },
  ],
  faqTitle: 'Câu hỏi thường gặp',
  questions: [
    { question: 'Multition dành cho ai?', answer: 'Multition dành cho học sinh, sinh viên muốn tìm đồng đội cho các cuộc thi như hackathon, giải case kinh doanh, marketing và thiết kế.' },
    { question: 'Mình có cần lập đội trước không?', answer: 'Bạn có thể bắt đầu một mình và ứng tuyển vào đội. Nếu đã có nhóm, bạn có thể đăng bài tìm thêm thành viên.' },
    { question: 'Mình có thể thử ở đâu?', answer: 'Nút “Thử bản demo” mở prototype tương tác để bạn thử hành trình tìm cuộc thi, xem hồ sơ và ứng tuyển. Prototype dùng dữ liệu mẫu để minh họa.' },
  ],
  closingTitle: 'Bắt đầu từ cuộc thi bạn thích.',
  closingDescription: 'Thử khám phá cuộc thi và tìm một đội hợp với bạn.',
  footerDescription: 'Tìm đồng đội cho cuộc thi của bạn.',
};

const english: typeof vietnamese = {
  title: 'Multition | Find your competition teammates',
  description: 'Discover competitions, find teammates by skills and availability, and form a team on Multition.',
  skip: 'Skip to main content',
  backToTop: 'Back to top',
  language: 'Language',
  menu: 'Open menu',
  closeMenu: 'Close menu',
  navigation: 'Main navigation',
  footerNavigation: 'Footer navigation',
  nav: { product: 'Features', workflow: 'How it works', faq: 'FAQ' },
  prototype: 'Try the demo',
  productStatus: 'Interactive prototype · App in development',
  figma: 'Figma design',
  audience: 'A team-finding app for high school and university students',
  heroTitle: 'Find your team for',
  heroAccent: 'the next competition.',
  heroDescription: 'Discover competitions you want to enter. Meet people whose skills, schedules and goals fit yours.',
  heroVisual: 'Multition mobile app screens',
  interestsAlt: 'Screen for choosing competition interests',
  homeAlt: 'Multition Home with Featured Competitions and Current Recruitment Posts tabs',
  disciplinesLabel: 'Competition fields',
  disciplines: ['Technology', 'Business', 'Marketing', 'Design'],
  tourTitle: 'From finding a competition to forming a team.',
  tourDescription: 'Recruitment posts get buried and often leave out key details. Multition brings competitions, open roles and profiles together so you know who to reach out to.',
  tourNavigation: 'Explore features',
  screenshotLanguage: 'Demo screens are in Vietnamese.',
  screens: {
    competitions: {
      name: 'Competitions',
      title: 'Find a competition worth entering.',
      description: 'Explore competitions in fields you care about. Check the organizer, rules and event details before looking for a team.',
      alt: 'Competition results with individually removable Marketing and Online filters',
    },
    team: {
      name: 'Find a team',
      title: 'See what the team needs.',
      description: 'Check open roles, required skills and the time commitment. Apply when it looks like a fit.',
      alt: 'Team Nova’s recruitment post for a UI/UX designer',
    },
    profile: {
      name: 'Profile',
      title: 'Show teammates what you’ve done.',
      description: 'Share your skills, availability and past work. Choose whether to share your résumé when applying so team leads can see what you can contribute.',
      alt: 'Multition member profile with skills and projects',
    },
    chat: {
      name: 'Chat',
      title: 'Talk before you team up.',
      description: 'Discuss roles, schedules and goals one-on-one. Once you join a team, coordinate in the team chat.',
      alt: 'A direct conversation between two Multition members',
    },
  },
  workflowTitle: 'Where are you starting?',
  paths: [
    { title: 'I’m looking for a team', description: 'Choose a competition, find a team with a role that fits you, and send an application.', href: '#tinh-nang-team', action: 'See how to find a team' },
    { title: 'My team needs someone', description: 'Post the role and the time commitment. Review incoming applications and approve the right candidate for your team.', href: '#tinh-nang-profile', action: 'See a sample profile' },
  ],
  faqTitle: 'Frequently asked questions',
  questions: [
    { question: 'Who is Multition for?', answer: 'Multition is for high school and university students looking for teammates for hackathons, business case competitions, marketing and design challenges.' },
    { question: 'Do I need a team before I start?', answer: 'You can start on your own and apply to a team. If you already have a team, post an opening to find another member.' },
    { question: 'Where can I try it?', answer: 'Select “Try the demo” to open an interactive prototype. You can browse competitions, view profiles and apply to a team using sample data.' },
  ],
  closingTitle: 'Start with a competition you like.',
  closingDescription: 'Try discovering competitions and finding a team that fits.',
  footerDescription: 'Find teammates for your next competition.',
};

export const translations = { vi: vietnamese, en: english };
export type LandingCopy = typeof vietnamese;

const languageKey = 'multition-language';

export function getInitialLanguage(): Language {
  try {
    return localStorage.getItem(languageKey) === 'vi' ? 'vi' : 'en';
  } catch {
    return 'en';
  }
}

export function saveLanguage(language: Language) {
  try {
    localStorage.setItem(languageKey, language);
  } catch {
    // The selection still applies to the current page.
  }
}
