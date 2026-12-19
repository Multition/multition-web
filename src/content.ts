import { androidApkName, androidRelease, androidVersion } from './site';

export type Language = 'vi' | 'en';

export const navigation = [
  ['#san-pham', 'product'],
  ['#cach-hoat-dong', 'workflow'],
  ['#faq', 'faq'],
] as const;

export const screenIds = ['competitions', 'team', 'proposal', 'profile', 'chat'] as const;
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
  homeAlt: 'Trang chủ Multition hiển thị danh sách cuộc thi nổi bật',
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
      description: 'Xem cuộc thi nổi bật trên Trang chủ hoặc tìm theo từ khóa ở mục Tìm kiếm. Mở một cuộc thi để xem thông tin chính thức và các đội đang tuyển cho cuộc thi đó.',
      alt: 'Màn hình tìm cuộc thi theo từ khóa, có tab Đội đang tuyển và Cuộc thi',
    },
    team: {
      name: 'Tìm đội',
      title: 'Biết đội đang cần ai.',
      description: 'Xem vai trò, kỹ năng và thời gian đội cần. Gửi đơn ngay từ bài tuyển, chọn chia sẻ CV nếu muốn và theo dõi phản hồi trong mục Ứng tuyển của tôi.',
      alt: 'Chi tiết bài tuyển UI/UX Designer của đội Nova',
    },
    proposal: {
      name: 'Đăng tuyển',
      title: 'Đăng tuyển kể cả khi chưa có cuộc thi.',
      description: 'Chọn một cuộc thi có sẵn hoặc đề xuất cuộc thi mới ngay trong form đăng tuyển. Trong lúc chờ xác minh, cuộc thi chỉ hiện kèm bài tuyển và ứng viên vẫn có thể gửi đơn.',
      alt: 'Form đề xuất cuộc thi và đăng tuyển trên Multition',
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
      alt: 'Màn hình chat nhóm của đội Nova trên Multition',
    },
  } satisfies Record<ScreenId, { name: string; title: string; description: string; alt: string }>,
  workflowTitle: 'Bạn đang ở bước nào?',
  paths: [
    { title: 'Mình đang tìm đội', description: 'Tìm cuộc thi bạn muốn tham gia, xem đội nào đang thiếu vai trò phù hợp rồi gửi ứng tuyển.', href: '#tinh-nang-team', action: 'Xem cách tìm đội' },
    { title: 'Đội mình đang tìm người', description: 'Đăng vai trò cần bổ sung, xem hồ sơ ứng viên và chấp nhận người phù hợp sau khi cuộc thi đã được xác minh.', href: '#tinh-nang-proposal', action: 'Xem cách đăng tuyển' },
  ],
  faqTitle: 'Câu hỏi thường gặp',
  questions: [
    { question: 'Multition dành cho ai?', answer: 'Multition dành cho học sinh, sinh viên muốn tìm đồng đội cho các cuộc thi như hackathon, giải case kinh doanh, marketing và thiết kế.' },
    { question: 'Mình có cần lập đội trước không?', answer: 'Bạn có thể bắt đầu một mình và ứng tuyển vào đội. Nếu đã có nhóm, bạn có thể đăng bài tìm thêm thành viên.' },
    { question: 'Ai xác minh cuộc thi được đề xuất?', answer: 'Quản trị viên Multition kiểm tra nguồn và có thể chỉnh tên, ban tổ chức hoặc link chính thức. Cuộc thi đã xác minh mới hiện riêng trong danh mục tìm kiếm. Nếu được chọn làm nổi bật, cuộc thi cũng hiện trên Trang chủ.' },
    { question: 'Mình có thể thử ở đâu?', answer: 'Nút “Thử bản demo” mở prototype Figma với dữ liệu mẫu. Bạn có thể tìm cuộc thi, xem bài tuyển và thử gửi đơn.' },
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
  homeAlt: 'Multition Home showing featured competitions',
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
      description: 'Browse featured competitions on Home or look them up by keyword in Search. Open a competition to see its official details and the teams recruiting for it.',
      alt: 'Keyword search with tabs for recruiting teams and competitions',
    },
    team: {
      name: 'Find a team',
      title: 'See what the team needs.',
      description: 'Check the role, required skills and weekly commitment. Apply from the post, choose whether to share your résumé, and track the response in My Applications.',
      alt: 'Team Nova’s recruitment post for a UI/UX designer',
    },
    proposal: {
      name: 'Post a role',
      title: 'Recruit for a competition you can’t find yet.',
      description: 'Select an existing competition or suggest one as you post a role. While verification is pending, the competition appears alongside that post and students can still apply.',
      alt: 'Multition form for suggesting a competition while publishing a recruitment post',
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
      alt: 'Multition team chat for Team Nova',
    },
  },
  workflowTitle: 'Where are you starting?',
  paths: [
    { title: 'I’m looking for a team', description: 'Choose a competition, find a team with a role that fits you, and send an application.', href: '#tinh-nang-team', action: 'See how to find a team' },
    { title: 'My team needs someone', description: 'Post an open role, review applicants’ profiles and accept the right candidate once the competition is verified.', href: '#tinh-nang-proposal', action: 'See how to post a role' },
  ],
  faqTitle: 'Frequently asked questions',
  questions: [
    { question: 'Who is Multition for?', answer: 'Multition is for high school and university students looking for teammates for hackathons, business case competitions, marketing and design challenges.' },
    { question: 'Do I need a team before I start?', answer: 'You can start on your own and apply to a team. If you already have a team, post an opening to find another member.' },
    { question: 'Who verifies suggested competitions?', answer: 'Multition admins check the source and can update the name, organizer or official link. Verified competitions appear in the Search directory. Featured ones also appear on Home.' },
    { question: 'Where can I try it?', answer: 'Select “Try the demo” to open the Figma prototype. You can browse competitions, open recruitment posts and try applying with sample data.' },
  ],
  closingTitle: 'Start with a competition you like.',
  closingDescription: 'Try discovering competitions and finding a team that fits.',
  footerDescription: 'Find teammates for your next competition.',
};

export type LandingCopy = typeof vietnamese;

export const releaseInfo = {
  vi: {
    download: 'Tải APK Android',
    installation: 'Cài Multition trên Android',
    availability: `Phiên bản ${androidVersion} · Đã kiểm thử trên Android 13`,
    steps: [
      `Tải ${androidApkName} về điện thoại Android và mở tệp.`,
      'Làm theo hướng dẫn cài đặt của Android. Nếu được hỏi, cho phép trình duyệt cài tệp từ nguồn này.',
      'Mở Multition, chọn Tiếp tục với Google và hoàn tất hồ sơ.',
    ],
    feedback: 'Gửi phản hồi',
    releaseNotes: 'Thông tin bản phát hành',
    screenshotLanguage: 'Ảnh chụp từ bản Android.',
    teamAlt: 'Chi tiết bài tuyển có số suất, kỹ năng và thời lượng tham gia',
    proposalAlt: 'Form đăng bài tuyển của Multition',
    profileAlt: 'Màn hình quyền riêng tư và hướng dẫn chia sẻ CV trong Multition',
    chatAlt: 'Màn hình chat nhóm của đội Multition Case Team',
    pilotQuestion: {
      question: 'Mình có thể thử ứng tuyển ở đâu?',
      answer: 'Tìm Multition Campus Case Challenge (Pilot) trong app. Đây là cuộc thi mô phỏng, có bài tuyển mẫu để thử ứng tuyển và theo dõi phản hồi.',
    },
    closingDescription: 'Tải Multition để tìm cuộc thi, ứng tuyển vào đội và trao đổi với đồng đội.',
  },
  en: {
    download: 'Download for Android',
    installation: 'Install Multition on Android',
    availability: `Version ${androidVersion} · Tested on Android 13`,
    steps: [
      `Download ${androidApkName} to your Android phone and open the file.`,
      'Follow the Android installer prompts. If Android asks, allow your browser to install the file from this source.',
      'Open Multition, select Continue with Google and complete your profile.',
    ],
    feedback: 'Send feedback',
    releaseNotes: 'Release notes',
    screenshotLanguage: 'Screenshots from the Android app. The app is in Vietnamese.',
    teamAlt: 'Multition recruitment details showing open spots, skills and weekly commitment',
    proposalAlt: 'Multition form for posting a recruitment opening',
    profileAlt: 'Privacy settings and résumé sharing guidance in the Multition app',
    chatAlt: 'Team chat in the Multition Android app',
    pilotQuestion: {
      question: 'Where can I try applying?',
      answer: 'Search for Multition Campus Case Challenge (Pilot). It is a sample competition with a demo opening where you can try applying and tracking a response.',
    },
    closingDescription: 'Download Multition to find a competition, apply to a team and talk to your teammates.',
  },
};

function withRelease(copy: LandingCopy, info: typeof releaseInfo.en): LandingCopy {
  return {
    ...copy,
    productStatus: info.availability,
    screenshotLanguage: info.screenshotLanguage,
    screens: {
      ...copy.screens,
      team: { ...copy.screens.team, alt: info.teamAlt },
      proposal: { ...copy.screens.proposal, alt: info.proposalAlt },
      profile: { ...copy.screens.profile, alt: info.profileAlt },
      chat: { ...copy.screens.chat, alt: info.chatAlt },
    },
    questions: [...copy.questions.slice(0, -1), info.pilotQuestion],
    closingDescription: info.closingDescription,
  };
}

export const translations = androidRelease
  ? { vi: withRelease(vietnamese, releaseInfo.vi), en: withRelease(english, releaseInfo.en) }
  : { vi: vietnamese, en: english };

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
