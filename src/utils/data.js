const b = (en, ar) => ({ en, ar });
export const NAV = [['home', b('Home', 'الرئيسية')], ['work', b('Work', 'الأعمال')], ['exp', b('Experience', 'الخبرة')], ['skills', b('Skills', 'المهارات')], ['contact', b('Contact', 'تواصل')]];
export const HERO = {
  hi: b('Hi, I’m', 'أهلًا، أنا'), name: b('Yasmeen Moawad', 'ياسمين معوض'), word: b('DEVELOPER', 'مطورة'), role: b('Flutter Developer', 'مطورة Flutter'),
  sub: b('Mobile apps for clients across the Gulf, MENA and the US, live on Google Play and the App Store.', 'تطبيقات موبايل لعملاء في الخليج والمنطقة وأمريكا، منشورة على Google Play وApp Store.'),
  chips: [b('Clean Architecture', 'معمارية نظيفة'), b('Real-time', 'لحظي'), b('Payments & Maps', 'دفع وخرائط')],
  c1: b('View my work', 'شوفي أعمالي'), c2: b('Work with me', 'اشتغلي معايا'), hint: b('Move your cursor to call me', 'حركي الماوس وناديني'), hint2: b('Scroll or move your cursor, she follows 👀', 'انزلي أو حركي الماوس، هي بتتابع 👀'),
  idle: b('listening', 'بسمعك'), hover: b('say hello 👋', 'قولي أهلًا 👋'), open: b('Open to projects', 'متاحة لمشاريع'), scroll: b('Scroll to see the work', 'انزلي لتشوفي الأعمال'),
};
export const STATS = [['5+', b('Production apps', 'تطبيقات منشورة')], ['17+', b('New tools adopted', 'أداة وتقنية جديدة')], ['30+', b('Students mentored', 'طالب درّبتهم')], ['3.54', b('CGPA out of 4.00', 'المعدل من 4.00')], ['196', b('Graduation project, out of 200', 'مشروع التخرج من 200')]];
export const SERVICES = [
  [b('Flutter app development', 'تطوير تطبيقات Flutter'), b('Production apps for Android and iOS, from planning to store release.', 'تطبيقات Android وiOS جاهزة للإنتاج من التخطيط للنشر.')],
  [b('Legacy code refactoring', 'إعادة هيكلة الكود القديم'), b('Turning old apps into clean, reusable and maintainable architecture.', 'تحويل التطبيقات القديمة لمعمارية نظيفة وقابلة للصيانة.')],
  [b('Real-time and voice', 'اللحظي والصوت'), b('Chat, WebSocket, Pusher, speech-to-text and text-to-speech.', 'شات، WebSocket، Pusher، وتحويل الكلام لنص والعكس.')],
  [b('Maps, payments and auth', 'خرائط ودفع وتسجيل دخول'), b('Google Maps, payment gateways, OTP and social authentication.', 'Google Maps وبوابات دفع وOTP وتسجيل اجتماعي.')],
  [b('Store deployment and CI/CD', 'النشر على المتاجر وCI/CD'), b('TestFlight, Google Play, App Store and automated pipelines.', 'TestFlight وGoogle Play وApp Store وأنظمة نشر تلقائية.')],
  [b('Teaching and mentoring', 'التدريس والإرشاد'), b('Flutter courses and curricula that students apply in real projects.', 'كورسات ومناهج Flutter يطبقها الطلاب في مشاريع حقيقية.')],
];
export const PROJECTS = [
  { k: 'LH', n: 'Lux Horse – Satwa', d: b('A digital marketplace for the equestrian community: horse trading, services, real-time chat and secure payments.', 'سوق رقمي لمجتمع الفروسية: بيع الخيول والخدمات وشات لحظي ودفع آمن.'), tags: ['Clean Architecture', 'Google Maps', 'Real-time Chat', 'Payments', 'OTP'], store: 1, big: 1, tone: 'terracotta' },
  { k: 'KP', n: 'KAPTLF – Riyadh Public Transport', d: b('A lost and found system for the Riyadh Public Transport network, with group chat and QR scanning.', 'منظومة مفقودات لشبكة النقل العام بالرياض مع شات جماعي وقارئ QR.'), tags: ['GetX', 'Pusher', 'QR Scanner', 'Dark/Light'], store: 1, tone: 'sage' },
  { k: 'SG', n: 'Show Gym', d: b('Club providers and members subscribe to and discover the latest offers nearby.', 'مقدمو النوادي والأعضاء يشتركون ويكتشفون أحدث العروض القريبة.'), tags: ['Firestore', 'Google Maps', 'GPS', 'Cubit'], store: 1, tone: 'amber' },
  { k: 'AD', n: 'Adala AI', d: b('Fast, secure legal services for individuals and companies, compliant with Saudi regulations.', 'خدمات قانونية سريعة وآمنة للأفراد والشركات متوافقة مع الأنظمة السعودية.'), tags: ['AI Chatbot', 'Firebase', 'Hive', 'Voice Recorder'], store: 1, tone: 'sage' },
  { k: 'LO', n: 'LOCUS', d: b('Graduation project: a space information and VR simulator for controlling educational satellites. I led the team.', 'مشروع التخرج: محاكي فضاء وواقع افتراضي للتحكم في أقمار صناعية تعليمية. قدت الفريق.'), tags: ['BLoC', 'AI Chatbot', 'Object Detection', 'MVVM'], gh: 1, tone: 'terracotta' },
  { k: 'CL', n: 'CLO', d: b('An AI app for relationship and self-awareness analysis with voice and text chat. In development and testing.', 'تطبيق ذكاء اصطناعي لتحليل العلاقات والوعي بالذات بشات صوتي ونصي. قيد التطوير والاختبار.'), tags: ['WebSocket PCM Voice', 'Speech-to-Text', 'Firestore', 'TestFlight'], wide: 1, tone: 'amber' },
];
export const EXP = [
  [b('Mobile Application Developer', 'مطورة تطبيقات موبايل'), 'Persist, United States', b('Remote, contractor', 'عن بُعد، مقاولة'), b('Jul 2026 – Now', 'يوليو 2026 – الآن'), [b('Building and improving Flutter features for American clients.', 'تطوير وتحسين ميزات Flutter لعملاء أمريكيين.'), b('Leading weekly client meetings and turning feedback into tasks.', 'قيادة اجتماعات أسبوعية مع العملاء وتحويل ملاحظاتهم لمهام.')]],
  [b('Mobile Application Developer (Flutter)', 'مطورة تطبيقات Flutter'), 'Jadara, Egypt', b('On-site, full-time', 'حضوري، دوام كامل'), b('Sep 2025 – Nov 2026', 'سبتمبر 2025 – نوفمبر 2026'), [b('Developed and maintained 5+ production apps for Gulf and MENA clients.', 'طوّرت وصنت 5+ تطبيقات لعملاء الخليج والمنطقة.'), b('Refactored 3+ legacy apps and adopted 17+ new tools and packages.', 'أعدت هيكلة 3+ تطبيقات قديمة واعتمدت 17+ أداة وحزمة جديدة.')]],
  [b('Flutter Instructor', 'مدرّبة Flutter'), 'ITI, Egypt', b('Hybrid, part-time', 'هجين، دوام جزئي'), b('Mar – Jul 2025', 'مارس – يوليو 2025'), [b('Mentored 30+ students through the full mobile app lifecycle.', 'درّبت 30+ طالبًا على دورة تطوير التطبيق كاملة.'), b('Wrote a curriculum of theory, exercises and demo apps.', 'كتبت منهجًا يجمع النظري والتمارين وتطبيقات تجريبية.')]],
  [b('Mobile App Development Intern', 'متدربة تطوير تطبيقات'), 'ITI, Egypt', b('Hybrid, full-time', 'هجين، دوام كامل'), b('2023', '2023'), [b('Completed 13+ tasks from planning to deployment.', 'أنجزت 13+ مهمة من التخطيط للنشر.'), b('Built WalletApp and earned a top-grade evaluation.', 'بنيت WalletApp وحصلت على تقييم بأعلى درجة.')]],
];
export const SKILLS = ['Dart', 'Flutter', 'Clean Architecture', 'BLoC / Cubit', 'GetX', 'Firebase', 'REST APIs', 'WebSocket', 'Pusher', 'CI/CD', 'Git', 'Dependency Injection', 'Animations', 'Responsive UI', 'TestFlight', 'Google Play', 'App Store'];
export const MORE = [
  [b('Awards', 'الجوائز'), [b('1st place, twice, at Smart Environment Hackathon', 'المركز الأول مرتين في Smart Environment Hackathon'), b('Final stage of Made In Egypt (MIE)', 'المرحلة النهائية في Made In Egypt'), b('6th place at IEEE VICTORIES 2.0', 'المركز السادس في IEEE VICTORIES 2.0')]],
  [b('Education', 'التعليم'), [b('B.Sc. Computer Science, Mansoura University (2021–2024)', 'بكالوريوس علوم الحاسب، جامعة المنصورة (2021–2024)'), b('Graduation project: 196/200, Excellent with Honors', 'مشروع التخرج: 196/200، ممتاز مع مرتبة الشرف')]],
  [b('Community', 'العمل التطوعي'), [b('Flutter instructor, BIOCODE Team', 'مدرّبة Flutter في BIOCODE'), b('Technical HR, IEEE ManCSC and CAT Reloaded', 'Technical HR في IEEE ManCSC وCAT Reloaded'), b('Head HR, MEGA Team', 'Head HR في MEGA Team')]],
  [b('Languages', 'اللغات'), [b('Arabic (native)', 'العربية (الأم)'), b('English (IELTS Academic 7)', 'الإنجليزية (IELTS Academic 7)'), b('Spanish (A1)', 'الإسبانية (A1)')]],
];
export const SEC = {
  services: b('How I can help.', 'إزاي أقدر أساعد.'), work: b('Apps I’ve shipped.', 'تطبيقات أطلقتها.'), exp: b('Where I’ve worked.', 'مسيرتي المهنية.'), skills: b('Toolbox.', 'أدواتي.'),
  contact: b('Have an app idea? Let’s build it.', 'عندك فكرة تطبيق؟ نبنيها سوا.'), play: 'Google Play', store: 'App Store', gh: 'GitHub', beta: b('In testing', 'قيد الاختبار'), nf: b('Page not found', 'الصفحة مش موجودة'), back: b('Back home', 'ارجعي للرئيسية'),
};
export const LINKS = { email: 'yasmeenmwd@gmail.com', phone: '+201099794847', linkedin: '#', github: '#', play: '#', store: '#' };
export const CAPTIONS = {
  home: b('Hi 👋 I’m Yasmeen', 'أهلًا 👋 أنا ياسمين'), work: b('Look at what I shipped…', 'بصّي على اللي أطلقته…'), services: b('Here’s how I can help', 'ده اللي أقدر أعمله'),
  exp: b('This is my journey', 'دي رحلتي'), skills: b('My toolbox', 'أدواتي'), contact: b('Let’s build something', 'يلا نبني حاجة'),
};
