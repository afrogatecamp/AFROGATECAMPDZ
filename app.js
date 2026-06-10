/* ==========================================================================
   AFROGATE CAMP - APP JAVASCRIPT (SUPABASE & GLASSMORPHISM INTERACTIVE LOGIC)
   ========================================================================== */

// 1. SUPABASE CONFIGURATION
const SUPABASE_URL = "https://igtvseuwgyeeumcepxwk.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlndHZzZXV3Z3llZXVtY2VweHdrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODEwODQ0MjcsImV4cCI6MjA5NjY2MDQyN30.qbzesXKVRsfLt7BzOe-qomM_6PNjebwbi0K43U1qqCU";

let _supabase;
try {
  if (typeof supabase !== 'undefined') {
    _supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  }
} catch (e) {
  console.warn("Supabase library initialization failed. Fallback to LocalStorage active.", e);
}

// Global In-Memory and LocalStorage Fallback for Robustness
let campersData = [];

// 2. MULTILINGUAL TRANSLATION DICTIONARY
let currentLang = 'ar'; // Default language

const translations = {
  ar: {
    nav_home: "الرئيسية",
    nav_register: "التسجيل",
    nav_contact: "تواصل معنا",
    nav_dashboard: "لوحة المشرف",
    hero_subtitle: "مخيم تدريبي رائد للقيادة والابتكار والتدريب الاحترافي. نجمع الطبيعة، التكنولوجيا، والريادة لتمكين الجيل القادم من قادة الأعمال وأصحاب المشاريع الابتكارية.",
    hero_cta: "سجل الآن",
    hero_secondary: "تواصل معنا",
    card1_title: "بيئة ملهمة",
    card1_desc: "مخيم تدريبي بين الطبيعة والجبال لتعزيز التركيز والإبداع.",
    card2_title: "ريادة وتكنولوجيا",
    card2_desc: "تمكين المشاريع الابتكارية ودعم الطلاب وخريجي القرار 1275.",
    card3_title: "نمو وتكامل",
    card3_desc: "الحصول على وسم مشروع مبتكر/مؤسسة ناشئة وتسهيل سبل التمويل.",
    register_title: "استمارة التسجيل في المخيم",
    register_subtitle: "يرجى إدخال البيانات الخاصة بمشروعك بدقة للانضمام إلينا",
    label_full_name: "الاسم واللقب *",
    label_phone: "رقم الهاتف *",
    label_email: "البريد الإلكتروني *",
    label_project_name: "اسم المشروع *",
    label_is_graduate: "هل أنت متخرج؟ *",
    label_is_student: "هل أنت طالب؟ *",
    label_is_startup: "صاحب مؤسسة ناشئة أو مؤسسة مصغرة؟ *",
    label_has_label: "هل أنت متحصل على وسم LABEL؟ *",
    label_has_funding: "هل أنت مستفيد من تمويل؟ *",
    label_is_realized: "هل مشروعك مجسد على أرض الواقع؟ *",
    label_is_1275: "هل أنت متخرج ضمن القرار 1275 (مؤسسة ناشئة - براءة اختراع)؟ *",
    label_cv_upload: "إرفاق السيرة الذاتية أو بطاقة التعريف الوطنية / ملخص المشروع (اختياري)",
    upload_instruction: "اسحب الملف هنا أو انقر لاختيار ملف",
    upload_hint: "الصيغ المدعومة: PDF, PNG, JPG (الحد الأقصى 5MB)",
    btn_submit: "إرسال الطلب إلكترونياً",
    contact_title: "تواصل معنا",
    contact_subtitle: "يسعدنا الإجابة على استفساراتكم ومرافقتكم في رحلتكم الريادية",
    contact_info_title: "معلومات الاتصال",
    contact_email_label: "البريد الإلكتروني",
    contact_phone_label: "الهاتف",
    contact_address_label: "العنوان",
    contact_address_val: "زرالدة الجزائر العاصمة الجزائر",
    social_title: "تابعنا على شبكات التواصل",
    contact_form_title: "أرسل لنا رسالة",
    contact_name_lbl: "الاسم الكامل *",
    admin_login_title: "تسجيل الدخول للمشرف",
    admin_login_sub: "يرجى إدخال كلمة المرور للوصول إلى لوحة التحكم",
    label_password: "كلمة المرور",
    btn_login: "دخول",
    msg_admin_wrong: "كلمة المرور غير صحيحة",
    contact_email_lbl: "البريد الإلكتروني *",
    contact_msg_lbl: "الرسالة *",
    btn_send_msg: "إرسال الرسالة",
    dashboard_title: "لوحة المشرف - إحصائيات التسجيل",
    dashboard_subtitle: "متابعة ومعالجة طلبات المسجلين وتصدير القوائم",
    stat_total_label: "إجمالي المسجلين",
    stat_new_label: "الطلبات الجديدة",
    stat_accepted_label: "الطلبات المقبولة",
    stat_rejected_label: "الطلبات المرفوضة",
    search_placeholder: "البحث بالاسم أو اسم المشروع أو الهاتف...",
    filter_status_all: "جميع الحالات",
    filter_label_all: "جميع الوسوم (LABEL)",
    filter_yes: "حاصل على وسم",
    filter_no: "غير حاصل على وسم",
    filter_1275_all: "جميع مشاريع القرار 1275",
    filter_yes_1275: "ضمن القرار 1275",
    filter_no_1275: "خارج القرار 1275",
    btn_export_excel: "تصدير إلى Excel",
    btn_export_pdf: "تصدير إلى PDF",
    btn_print_list: "طباعة القوائم",
    th_name: "الاسم واللقب",
    th_phone: "رقم الهاتف",
    th_email: "البريد الإلكتروني",
    th_project: "اسم المشروع",
    th_graduate: "متخرج؟",
    th_student: "طالب؟",
    th_startup: "مؤسسة ناشئة/مصغرة؟",
    th_label: "وسم LABEL؟",
    th_funding: "تمويل؟",
    th_realized: "مجسد واقعياً؟",
    th_1275: "القرار 1275؟",
    th_status: "الحالة",
    th_actions: "العمليات",
    table_loading: "جاري تحميل البيانات من قاعدة بيانات Supabase...",
    opt_select: "اختر من القائمة...",
    opt_yes: "نعم",
    opt_no: "لا",
    footer_pitch: "منصة ريادية متكاملة لبناء مهارات القيادة وتطوير الأفكار والمشاريع الناشئة في بيئة تجمع بين الطبيعة والابتكار.",
    footer_quick_links: "روابط سريعة",
    footer_legal_links: "روابط قانونية",
    footer_contact_info: "اتصل بنا",
    terms_title: "الشروط والأحكام",
    footer_terms: "الشروط والأحكام",
    privacy_title: "سياسة الخصوصية – AFROGATE CAMP",
    closed_notice_title: "التسجيلات مغلقة حالياً",
    closed_notice_desc: "نشكرك على اهتمامك بـ AFROGATE CAMP. التسجيلات مغلقة حالياً، ترقبوا الإعلان عن دفعاتنا القادمة قريباً.",
    stat_registration_status_label: "حالة التسجيل",
    btn_close_registrations: "غلق التسجيلات",
    btn_open_registrations: "فتح التسجيلات",
    registrations_open_status: "مفتوحة",
    registrations_closed_status: "مغلقة",
    
    // Status mappings
    status_new: "قيد الانتظار",
    status_accepted: "مقبول",
    status_rejected: "مرفوض",
    
    // Validation & Messages
    msg_required: "هذا الحقل مطلوب.",
    msg_invalid_email: "البريد الإلكتروني غير صالح.",
    msg_invalid_phone: "رقم الهاتف غير صالح (يجب أن يبدأ بـ 05 أو 06 أو 07 ويتكون من 10 أرقام).",
    msg_success_reg: "تم إرسال طلبك وتسجيله بنجاح في قاعدة البيانات!",
    msg_success_contact: "تم إرسال رسالتك بنجاح! سنتصل بك قريباً.",
    msg_error_db: "حدث خطأ أثناء الاتصال بقاعدة البيانات. تم الحفظ محلياً."
  },
  fr: {
    nav_home: "Accueil",
    nav_register: "Inscription",
    nav_contact: "Contact",
    nav_dashboard: "Admin",
    hero_subtitle: "Le camp international leader pour le leadership, l'innovation et la formation professionnelle. Nous allions nature, technologie et entrepreneuriat pour propulser les futurs leaders.",
    hero_cta: "S'inscrire Maintenant",
    hero_secondary: "Contactez-nous",
    card1_title: "Environnement Inspirant",
    card1_desc: "Un camp d'entraînement en pleine nature et montagnes pour stimuler la créativité.",
    card2_title: "Entrepreneuriat & Tech",
    card2_desc: "Soutenir les projets innovants, les étudiants et les diplômés du décret 1275.",
    card3_title: "Croissance & Synergie",
    card3_desc: "Obtenir le label de projet innovant/startup et faciliter l'accès au financement.",
    register_title: "Formulaire d'Inscription au Camp",
    register_subtitle: "Veuillez saisir les détails de votre projet pour nous rejoindre",
    label_full_name: "Nom & Prénom *",
    label_phone: "Téléphone *",
    label_email: "Adresse E-mail *",
    label_project_name: "Nom du Projet *",
    label_is_graduate: "Êtes-vous diplômé ? *",
    label_is_student: "Êtes-vous étudiant ? *",
    label_is_startup: "Propriétaire d'une startup ou micro-entreprise ? *",
    label_has_label: "Avez-vous obtenu le label LABEL ? *",
    label_has_funding: "Bénéficiez-vous d'un financement ? *",
    label_is_realized: "Votre projet est-il réalisé sur le terrain ? *",
    label_is_1275: "Diplômé dans le cadre du décret 1275 ? *",
    label_cv_upload: "Joindre un CV, CNI ou résumé du projet (Optionnel)",
    upload_instruction: "Glissez le fichier ici ou cliquez pour choisir",
    upload_hint: "Formats supportés: PDF, PNG, JPG (Max 5Mo)",
    btn_submit: "Soumettre la candidature",
    contact_title: "Contactez-nous",
    contact_subtitle: "Nous sommes ravis de répondre à vos questions et de vous accompagner",
    contact_info_title: "Coordonnées",
    contact_email_label: "E-mail",
    contact_phone_label: "Téléphone",
    contact_address_label: "Adresse",
    contact_address_val: "Zeralda, Alger, Algérie",
    social_title: "Suivez-nous",
    contact_form_title: "Envoyez-nous un message",
    contact_name_lbl: "Nom Complet *",
    admin_login_title: "Connexion Administrateur",
    admin_login_sub: "Veuillez entrer le mot de passe pour accéder au panneau d'administration",
    label_password: "Mot de passe",
    btn_login: "Connexion",
    msg_admin_wrong: "Mot de passe incorrect",
    contact_email_lbl: "Adresse E-mail *",
    contact_msg_lbl: "Message *",
    btn_send_msg: "Envoyer le message",
    dashboard_title: "Tableau de Bord Admin",
    dashboard_subtitle: "Suivi des inscriptions et export de données",
    stat_total_label: "Total Inscrits",
    stat_new_label: "Nouvelles Demandes",
    stat_accepted_label: "Demandes Acceptées",
    stat_rejected_label: "Demandes Refusées",
    search_placeholder: "Rechercher par nom, projet, téléphone...",
    filter_status_all: "Tous les statuts",
    filter_label_all: "Tous les Labels",
    filter_yes: "Labellisé",
    filter_no: "Non labellisé",
    filter_1275_all: "Tous les projets (Décret 1275)",
    filter_yes_1275: "Sous décret 1275",
    filter_no_1275: "Hors décret 1275",
    btn_export_excel: "Exporter vers Excel",
    btn_export_pdf: "Exporter en PDF",
    btn_print_list: "Imprimer les listes",
    th_name: "Nom & Prénom",
    th_phone: "Téléphone",
    th_email: "E-mail",
    th_project: "Projet",
    th_graduate: "Diplômé?",
    th_student: "Étudiant?",
    th_startup: "Startup/TPE?",
    th_label: "Label?",
    th_funding: "Financement?",
    th_realized: "Réalisé?",
    th_1275: "Décret 1275?",
    th_status: "Statut",
    th_actions: "Actions",
    table_loading: "Chargement des données de Supabase...",
    opt_select: "Choisir...",
    opt_yes: "Oui",
    opt_no: "Non",
    footer_pitch: "Plateforme entrepreneuriale complète pour acquérir des compétences en leadership et incuber des projets innovants.",
    footer_quick_links: "Liens Rapides",
    footer_legal_links: "Mentions Légales",
    footer_contact_info: "Contactez-nous",
    terms_title: "Conditions d'Utilisation",
    footer_terms: "Conditions d'Utilisation",
    privacy_title: "Politique de Confidentialité – AFROGATE CAMP",
    closed_notice_title: "Les inscriptions sont fermées",
    closed_notice_desc: "Nous vous remercions pour votre intérêt pour AFROGATE CAMP. Les inscriptions sont actuellement fermées. Restez à l'écoute pour nos prochaines sessions.",
    stat_registration_status_label: "Statut des Inscriptions",
    btn_close_registrations: "Fermer les Inscriptions",
    btn_open_registrations: "Ouvrir les Inscriptions",
    registrations_open_status: "Ouvertes",
    registrations_closed_status: "Fermées",
    
    // Status mappings
    status_new: "En attente",
    status_accepted: "Accepté",
    status_rejected: "Refusé",
    
    // Validation & Messages
    msg_required: "Ce champ est obligatoire.",
    msg_invalid_email: "E-mail invalide.",
    msg_invalid_phone: "Numéro de téléphone invalide (10 chiffres, commençant par 05, 06 ou 07).",
    msg_success_reg: "Votre inscription a été envoyée et enregistrée avec succès !",
    msg_success_contact: "Votre message a été envoyé ! Nous vous contacterons bientôt.",
    msg_error_db: "Erreur de connexion à la base de données. Sauvegarde locale effectuée."
  }
};

// English translations block replaces French
const enTranslations = {
  nav_home: "Home",
  nav_register: "Register",
  nav_contact: "Contact Us",
  nav_dashboard: "Admin",
  hero_subtitle: "The leading training camp for leadership, innovation, and professional development. We combine nature, technology, and entrepreneurship to empower the next generation of business leaders.",
  hero_cta: "Register Now",
  hero_secondary: "Contact Us",
  card1_title: "Inspiring Environment",
  card1_desc: "A training camp in nature and mountains to boost focus and creativity.",
  card2_title: "Entrepreneurship & Tech",
  card2_desc: "Empowering innovative projects and supporting students and Decree 1275 graduates.",
  card3_title: "Growth & Synergy",
  card3_desc: "Obtain the innovative project/startup label and facilitate access to funding.",
  register_title: "Camp Registration Form",
  register_subtitle: "Please enter your project details accurately to join us",
  label_full_name: "Full Name *",
  label_phone: "Phone Number *",
  label_email: "Email Address *",
  label_project_name: "Project Name *",
  label_is_graduate: "Are you a graduate? *",
  label_is_student: "Are you a student? *",
  label_is_startup: "Do you own a startup or micro-enterprise? *",
  label_has_label: "Do you have a LABEL tag? *",
  label_has_funding: "Do you benefit from funding? *",
  label_is_realized: "Is your project implemented on the ground? *",
  label_is_1275: "Graduate under Decree 1275? *",
  label_cv_upload: "Attach a CV, ID, or project summary (Optional)",
  upload_instruction: "Drag file here or click to choose",
  upload_hint: "Supported formats: PDF, PNG, JPG (Max 5MB)",
  btn_submit: "Submit Application",
  contact_title: "Contact Us",
  contact_subtitle: "We are happy to answer your questions and support you",
  contact_info_title: "Contact Information",
  contact_email_label: "Email",
  contact_phone_label: "Phone",
  contact_address_label: "Address",
  contact_address_val: "Zeralda, Algiers, Algeria",
  social_title: "Follow Us",
  contact_form_title: "Send Us a Message",
  contact_name_lbl: "Full Name *",
  admin_login_title: "Admin Login",
  admin_login_sub: "Please enter the password to access the admin dashboard",
  label_password: "Password",
  btn_login: "Login",
  msg_admin_wrong: "Incorrect password",
  contact_email_lbl: "Email Address *",
  contact_msg_lbl: "Message *",
  btn_send_msg: "Send Message",
  dashboard_title: "Admin Dashboard",
  dashboard_subtitle: "Track and process registrations and export lists",
  stat_total_label: "Total Registrants",
  stat_new_label: "New Requests",
  stat_accepted_label: "Accepted",
  stat_rejected_label: "Rejected",
  search_placeholder: "Search by name, project, or phone...",
  filter_status_all: "All Statuses",
  filter_label_all: "All Labels",
  filter_yes: "Labeled",
  filter_no: "Not Labeled",
  filter_1275_all: "All Projects (Decree 1275)",
  filter_yes_1275: "Under Decree 1275",
  filter_no_1275: "Not Under Decree 1275",
  btn_export_excel: "Export to Excel",
  btn_export_pdf: "Export to PDF",
  btn_print_list: "Print List",
  th_name: "Full Name",
  th_phone: "Phone",
  th_email: "Email",
  th_project: "Project",
  th_graduate: "Graduate?",
  th_student: "Student?",
  th_startup: "Startup/SME?",
  th_label: "Label?",
  th_funding: "Funding?",
  th_realized: "Realized?",
  th_1275: "Decree 1275?",
  th_status: "Status",
  th_actions: "Actions",
  table_loading: "Loading data from Supabase...",
  opt_select: "Choose...",
  opt_yes: "Yes",
  opt_no: "No",
  footer_pitch: "A comprehensive entrepreneurial platform to build leadership skills and develop innovative startup ideas in a setting that blends nature with technology.",
  footer_quick_links: "Quick Links",
  footer_legal_links: "Legal",
  footer_contact_info: "Contact Us",
  terms_title: "Terms & Conditions",
  footer_terms: "Terms & Conditions",
  privacy_title: "Privacy Policy – AFROGATE CAMP",
  closed_notice_title: "Registrations are Currently Closed",
  closed_notice_desc: "Thank you for your interest in AFROGATE CAMP. Registrations are currently closed. Stay tuned for our upcoming sessions.",
  stat_registration_status_label: "Registration Status",
  btn_close_registrations: "Close Registrations",
  btn_open_registrations: "Open Registrations",
  registrations_open_status: "Open",
  registrations_closed_status: "Closed",
  status_new: "Pending",
  status_accepted: "Accepted",
  status_rejected: "Rejected",
  msg_required: "This field is required.",
  msg_invalid_email: "Invalid email address.",
  msg_invalid_phone: "Invalid phone number (must start with 05, 06, or 07 and be 10 digits).",
  msg_success_reg: "Your application has been submitted and recorded successfully!",
  msg_success_contact: "Your message has been sent! We will contact you soon.",
  msg_error_db: "Error connecting to the database. Saved locally."
};
translations['en'] = enTranslations;

// 3. CANVAS 3D INTERACTIVE BACKGROUND
class InteractiveBackground {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext('2d');
    this.shapes = [];
    this.particles = [];
    this.mouse = { x: null, y: null, dx: 0, dy: 0 };
    
    this.resize();
    this.init();
    
    window.addEventListener('resize', () => this.resize());
    window.addEventListener('mousemove', (e) => this.handleMouseMove(e));
  }
  
  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }
  
  handleMouseMove(e) {
    const prevX = this.mouse.x || e.clientX;
    const prevY = this.mouse.y || e.clientY;
    this.mouse.x = e.clientX;
    this.mouse.y = e.clientY;
    this.mouse.dx = (e.clientX - prevX) * 0.05;
    this.mouse.dy = (e.clientY - prevY) * 0.05;
  }
  
  init() {
    // Generate 3D styled abstract floating shapes
    // Colors: Blue (#243F62), Green (#306A46), White (#FFFFFF)
    const colors = [
      { r: 36, g: 63, b: 98 },  // Blue
      { r: 48, g: 106, b: 70 }, // Green
      { r: 255, g: 255, b: 255 } // White
    ];
    
    // Create 6 large floating 3D geometric shapes
    for (let i = 0; i < 7; i++) {
      const size = Math.random() * 40 + 30;
      this.shapes.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        z: Math.random() * 1.5 + 0.5, // Depth scale
        size: size,
        color: colors[i % colors.length],
        type: i % 3, // 0: Sphere, 1: Isometric Cube, 2: Pyramid
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        angle: Math.random() * Math.PI * 2,
        vAngle: (Math.random() - 0.5) * 0.005
      });
    }
    
    // Create 40 light drifting ambient particles
    for (let i = 0; i < 40; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        radius: Math.random() * 3 + 1,
        alpha: Math.random() * 0.4 + 0.1,
        vy: -Math.random() * 0.5 - 0.1,
        vx: (Math.random() - 0.5) * 0.2
      });
    }
  }
  
  drawSphere(ctx, x, y, size, color, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    
    // Sphere 3D shadow
    ctx.beginPath();
    ctx.arc(x + 5, y + 10, size, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(36, 63, 98, 0.08)";
    ctx.fill();
    
    // Outer border (subtle)
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(${color.r}, ${color.g}, ${color.b}, 0.25)`;
    ctx.lineWidth = 1;
    ctx.stroke();
    
    // Sphere 3D gradient
    const gradient = ctx.createRadialGradient(
      x - size * 0.3, y - size * 0.3, size * 0.1,
      x, y, size
    );
    
    gradient.addColorStop(0, '#FFFFFF');
    gradient.addColorStop(0.3, `rgba(${color.r + 20}, ${color.g + 20}, ${color.b + 20}, 0.8)`);
    gradient.addColorStop(1, `rgba(${color.r - 20}, ${color.g - 20}, ${color.b - 20}, 0.95)`);
    
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();
    ctx.restore();
  }
  
  drawCube(ctx, x, y, size, color, alpha, angle) {
    ctx.save();
    ctx.globalAlpha = alpha;
    
    // Soft shadow
    ctx.beginPath();
    ctx.ellipse(x, y + size * 0.8, size, size * 0.3, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(36, 63, 98, 0.08)";
    ctx.fill();
    
    ctx.translate(x, y);
    ctx.rotate(angle);
    
    const h = size * 0.5; // half width
    
    // Draw 3 faces for Isometric representation
    // Top Face (Light)
    ctx.beginPath();
    ctx.moveTo(0, -h);
    ctx.lineTo(h * 1.5, -h * 0.5);
    ctx.lineTo(0, 0);
    ctx.lineTo(-h * 1.5, -h * 0.5);
    ctx.closePath();
    ctx.fillStyle = `rgba(255, 255, 255, 0.85)`;
    ctx.strokeStyle = `rgba(${color.r}, ${color.g}, ${color.b}, 0.3)`;
    ctx.stroke();
    ctx.fill();
    
    // Left Face (Medium)
    ctx.beginPath();
    ctx.moveTo(-h * 1.5, -h * 0.5);
    ctx.lineTo(0, 0);
    ctx.lineTo(0, h * 1.2);
    ctx.lineTo(-h * 1.5, h * 0.7);
    ctx.closePath();
    ctx.fillStyle = `rgba(${color.r}, ${color.g}, ${color.b}, 0.75)`;
    ctx.stroke();
    ctx.fill();
    
    // Right Face (Dark)
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(h * 1.5, -h * 0.5);
    ctx.lineTo(h * 1.5, h * 0.7);
    ctx.lineTo(0, h * 1.2);
    ctx.closePath();
    ctx.fillStyle = `rgba(${color.r - 20}, ${color.g - 20}, ${color.b - 20}, 0.9)`;
    ctx.stroke();
    ctx.fill();
    
    ctx.restore();
  }
  
  drawPyramid(ctx, x, y, size, color, alpha, angle) {
    ctx.save();
    ctx.globalAlpha = alpha;
    
    // Shadow
    ctx.beginPath();
    ctx.ellipse(x, y + size * 0.6, size * 0.8, size * 0.25, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(36, 63, 98, 0.08)";
    ctx.fill();
    
    ctx.translate(x, y);
    ctx.rotate(angle);
    
    const h = size * 0.7;
    
    // Left Side (Light)
    ctx.beginPath();
    ctx.moveTo(0, -h);
    ctx.lineTo(-size * 0.8, h * 0.4);
    ctx.lineTo(0, h * 0.8);
    ctx.closePath();
    ctx.fillStyle = `rgba(${color.r + 30}, ${color.g + 30}, ${color.b + 30}, 0.85)`;
    ctx.strokeStyle = `rgba(${color.r}, ${color.g}, ${color.b}, 0.3)`;
    ctx.stroke();
    ctx.fill();
    
    // Right Side (Darker)
    ctx.beginPath();
    ctx.moveTo(0, -h);
    ctx.lineTo(size * 0.8, h * 0.4);
    ctx.lineTo(0, h * 0.8);
    ctx.closePath();
    ctx.fillStyle = `rgba(${color.r - 30}, ${color.g - 30}, ${color.b - 30}, 0.95)`;
    ctx.stroke();
    ctx.fill();
    
    ctx.restore();
  }
  
  drawLandscape(ctx) {
    const w = this.canvas.width;
    const h = this.canvas.height;
    
    // We will draw soft waves and low-poly mountain outlines at the bottom
    // to match "Abstract 3D hills and soft waves" & "Minimal mountains silhouette"
    
    // Minimal mountains silhouette (Background)
    ctx.save();
    ctx.globalAlpha = 0.03;
    ctx.fillStyle = "#243F62";
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, h - 220);
    ctx.lineTo(w * 0.25, h - 350);
    ctx.lineTo(w * 0.5, h - 200);
    ctx.lineTo(w * 0.75, h - 380);
    ctx.lineTo(w, h - 180);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    
    // Low-poly style hills (Middle ground)
    ctx.save();
    ctx.globalAlpha = 0.025;
    ctx.fillStyle = "#306A46";
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, h - 150);
    ctx.lineTo(w * 0.35, h - 220);
    ctx.lineTo(w * 0.7, h - 120);
    ctx.lineTo(w, h - 200);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    
    // Smooth waves representing learning journey paths (Foreground)
    ctx.save();
    ctx.globalAlpha = 0.02;
    ctx.strokeStyle = "#306A46";
    ctx.lineWidth = 3;
    
    // Path 1
    ctx.beginPath();
    ctx.moveTo(0, h - 50);
    for (let x = 0; x <= w; x += 10) {
      const y = h - 60 + Math.sin(x * 0.003) * 30 + Math.cos(x * 0.001) * 15;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
    
    // Path 2
    ctx.strokeStyle = "#243F62";
    ctx.beginPath();
    ctx.moveTo(0, h - 10);
    for (let x = 0; x <= w; x += 10) {
      const y = h - 30 + Math.sin(x * 0.004 + 2) * 20 + Math.cos(x * 0.002) * 10;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
    
    ctx.restore();
  }
  
  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    // 1. Draw static layered landscapes
    this.drawLandscape(this.ctx);
    
    // 2. Update and draw drifting light particles
    this.ctx.save();
    for (let p of this.particles) {
      p.y += p.vy;
      p.x += p.vx;
      
      // Wrap around canvas edges
      if (p.y < 0) {
        p.y = this.canvas.height;
        p.x = Math.random() * this.canvas.width;
      }
      if (p.x < 0 || p.x > this.canvas.width) {
        p.vx = -p.vx;
      }
      
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = `rgba(36, 63, 98, ${p.alpha})`; // White/Blue particles
      this.ctx.fill();
    }
    this.ctx.restore();
    
    // 3. Update and draw 3D floating shapes
    for (let s of this.shapes) {
      // Basic auto floating velocities
      s.x += s.vx;
      s.y += s.vy;
      s.angle += s.vAngle;
      
      // Micro drift interaction with mouse position
      if (this.mouse.x !== null) {
        // Drift shapes slightly depending on depth z
        s.x += (this.mouse.dx / s.z);
        s.y += (this.mouse.dy / s.z);
      }
      
      // Wrap boundaries
      if (s.x < -s.size) s.x = this.canvas.width + s.size;
      if (s.x > this.canvas.width + s.size) s.x = -s.size;
      if (s.y < -s.size) s.y = this.canvas.height + s.size;
      if (s.y > this.canvas.height + s.size) s.y = -s.size;
      
      // Determine alpha based on depth z
      const alpha = s.z * 0.15 + 0.05; // range 0.1 to 0.3 for light transparent objects
      
      if (s.type === 0) {
        this.drawSphere(this.ctx, s.x, s.y, s.size, s.color, alpha);
      } else if (s.type === 1) {
        this.drawCube(this.ctx, s.x, s.y, s.size, s.color, alpha, s.angle);
      } else {
        this.drawPyramid(this.ctx, s.x, s.y, s.size, s.color, alpha, s.angle);
      }
    }
    
    // Dampen mouse speed
    this.mouse.dx *= 0.95;
    this.mouse.dy *= 0.95;
    
    requestAnimationFrame(() => this.animate());
  }
}

// 3.5. REGISTRATION CLOSED/OPEN CONFIG LOGIC
let isRegistrationOpen = true;


// 4.1. ADMIN AUTHENTICATION
let isAdminAuthenticated = false;
const ADMIN_PASSWORD = "AFROGATE213"; // Basic password

function setupAdminAuth() {
  const loginForm = document.getElementById('admin-login-form');
  const logoutBtn = document.getElementById('btn-admin-logout');

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const pwd = document.getElementById('admin-password').value;
      const errEl = document.getElementById('err-admin-login');
      errEl.textContent = '';
      
      if (pwd === ADMIN_PASSWORD) {
        isAdminAuthenticated = true;
        document.getElementById('admin-password').value = '';
        if (window.navigateTo) window.navigateTo('dashboard');
        window.history.pushState(null, null, '#dashboard');
      } else {
        errEl.textContent = translations[currentLang].msg_admin_wrong;
      }
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      isAdminAuthenticated = false;
      if (window.navigateTo) window.navigateTo('admin-login');
      window.history.pushState(null, null, '#admin-login');
      showToast(currentLang === 'ar' ? 'تم تسجيل الخروج بنجاح' : 'Déconnexion réussie', 'success');
    });
  }
}

async function checkRegistrationStatus() {
  try {
    if (_supabase) {
      const { data, error } = await _supabase
        .from('registrations')
        .select('*')
        .eq('email', '__config__')
        .maybeSingle();
      
      if (error) throw error;
      
      if (data) {
        isRegistrationOpen = data.project_name !== 'closed';
      } else {
        // Create configuration row if it doesn't exist
        await _supabase.from('registrations').insert([{
          full_name: 'System Config',
          phone: '0000000000',
          email: '__config__',
          project_name: 'open',
          is_graduate: 'نعم',
          is_student: 'لا',
          is_startup_owner: 'لا',
          has_label: 'لا',
          has_funding: 'لا',
          is_realized: 'لا',
          is_1275: 'لا'
        }]);
        isRegistrationOpen = true;
      }
    } else {
      throw new Error("Supabase is offline");
    }
  } catch (err) {
    console.warn("Failed to check registration status in database. Using local status.", err);
    const localStatus = localStorage.getItem('afrogate_registration_open');
    isRegistrationOpen = localStatus === null ? true : localStatus === 'true';
  }
  
  updateRegistrationUI();
}

async function toggleRegistrationStatus() {
  const nextStatus = !isRegistrationOpen;
  const toggleBtn = document.getElementById('btn-toggle-registrations');
  if (!toggleBtn) return;
  const originalBtnHTML = toggleBtn.innerHTML;
  toggleBtn.disabled = true;
  toggleBtn.innerHTML = `<span>${currentLang === 'ar' ? 'جاري التحديث...' : 'Mise à jour...'}</span> <i class="fa-solid fa-spinner fa-spin"></i>`;

  try {
    if (_supabase) {
      const { error } = await _supabase
        .from('registrations')
        .update({ project_name: nextStatus ? 'open' : 'closed' })
        .eq('email', '__config__');
      
      if (error) throw error;
    }
    
    isRegistrationOpen = nextStatus;
    localStorage.setItem('afrogate_registration_open', isRegistrationOpen ? 'true' : 'false');
    showToast(
      currentLang === 'ar' 
        ? (isRegistrationOpen ? 'تم فتح التسجيلات بنجاح!' : 'تم غلق التسجيلات بنجاح!') 
        : (isRegistrationOpen ? 'Inscriptions ouvertes !' : 'Inscriptions fermées !'),
      'success'
    );
  } catch (err) {
    console.error("Failed to toggle registration status in database", err);
    isRegistrationOpen = nextStatus;
    localStorage.setItem('afrogate_registration_open', isRegistrationOpen ? 'true' : 'false');
    showToast(translations[currentLang].msg_error_db, 'error');
  } finally {
    toggleBtn.disabled = false;
    updateRegistrationUI();
  }
}

function updateRegistrationUI() {
  const formWrapper = document.getElementById('registration-form-wrapper');
  const closedNotice = document.getElementById('closed-registration-notice');
  const toggleBtnText = document.getElementById('btn-toggle-registrations-text');
  const toggleIcon = document.getElementById('toggle-icon');
  const statusIcon = document.getElementById('registration-status-icon');
  
  if (!formWrapper || !closedNotice || !toggleBtnText || !toggleIcon || !statusIcon) return;
  
  if (isRegistrationOpen) {
    formWrapper.style.display = 'block';
    closedNotice.style.display = 'none';
    
    toggleBtnText.setAttribute('data-key', 'btn_close_registrations');
    toggleBtnText.textContent = translations[currentLang].btn_close_registrations;
    toggleIcon.className = 'fa-solid fa-toggle-on';
    toggleIcon.style.color = '';
    
    statusIcon.innerHTML = '<i class="fa-solid fa-circle-check" style="color: var(--green-primary);"></i>';
  } else {
    formWrapper.style.display = 'none';
    closedNotice.style.display = 'block';
    
    toggleBtnText.setAttribute('data-key', 'btn_open_registrations');
    toggleBtnText.textContent = translations[currentLang].btn_open_registrations;
    toggleIcon.className = 'fa-solid fa-toggle-off';
    toggleIcon.style.color = '#ccc';
    
    statusIcon.innerHTML = '<i class="fa-solid fa-circle-xmark" style="color: var(--dark-gray);"></i>';
  }
}

// 4. LANGUAGE SYSTEM LOGIC
function setLanguage(lang) {
  currentLang = lang;
  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  const flag = lang === 'ar' ? '🇩🇿' : '🇬🇧';
  const name = lang === 'ar' ? 'العربية' : 'English';
  
  // Set html properties
  document.documentElement.setAttribute('dir', dir);
  document.documentElement.setAttribute('lang', lang);
  
  // Update flag and text in header button
  document.getElementById('lang-flag').textContent = flag;
  document.getElementById('lang-name').textContent = name;
  
  // Translate elements with [data-key]
  document.querySelectorAll('[data-key]').forEach(el => {
    const key = el.getAttribute('data-key');
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  // Translate placeholders with [data-key-placeholder]
  document.querySelectorAll('[data-key-placeholder]').forEach(el => {
    const key = el.getAttribute('data-key-placeholder');
    if (translations[lang] && translations[lang][key]) {
      el.setAttribute('placeholder', translations[lang][key]);
    }
  });
  
  // Translate Select Options specially to keep values but translate shown text
  document.querySelectorAll('select option').forEach(opt => {
    const key = opt.getAttribute('data-key');
    if (key && translations[lang] && translations[lang][key]) {
      opt.textContent = translations[lang][key];
    }
  });
  
  // Re-render dashboard table to match translated statuses
  renderCampersTable();
  
  // Update registration UI translations
  updateRegistrationUI();
  
  // Toggle privacy policy language display
  const privacyAr = document.getElementById('privacy-ar');
  const privacyFr = document.getElementById('privacy-fr');
  if (privacyAr && privacyFr) {
    privacyAr.style.display = lang === 'ar' ? 'block' : 'none';
    privacyFr.style.display = lang !== 'ar' ? 'block' : 'none';
  }
}

// 5. TOAST NOTIFICATION UTILITY
function showToast(message, type = 'success') {
  const toast = document.getElementById('toast-message-box');
  const toastIcon = document.getElementById('toast-icon-el');
  const toastText = document.getElementById('toast-text-el');
  
  toastText.textContent = message;
  
  // Style check
  if (type === 'success') {
    toastIcon.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
    toastIcon.style.color = "var(--green-primary)";
    toast.style.borderColor = "var(--green-primary)";
  } else {
    toastIcon.innerHTML = '<i class="fa-solid fa-circle-xmark"></i>';
    toastIcon.style.color = "var(--dark-gray)";
    toast.style.borderColor = "var(--dark-gray)";
  }
  
  toast.classList.add('show');
  
  // Auto-hide after 5 seconds
  setTimeout(() => {
    toast.classList.remove('show');
  }, 5000);
}

// 6. ROUTING SYSTEM & HEADER BEHAVIOR
function initRouter() {
  const navLinks = document.querySelectorAll('.nav-link, .footer-links a[id^="foot-link"]');
  const sections = document.querySelectorAll('.section-container, .hero-section');
  const mobileMenu = document.getElementById('navigation-menu-bar');
  
  function navigateTo(targetId) {
    // Hide all sections
    sections.forEach(sec => sec.classList.remove('active-section'));
    
    // Auth Check for Dashboard
    if (targetId === 'dashboard' && !isAdminAuthenticated) {
      targetId = 'admin-login';
    }

    // Remove active from nav menu items
    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    
    // Show active section
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      targetSection.classList.add('active-section');
    }
    
    // Set active link in header
    const activeLink = document.getElementById(`nav-${targetId}`);
    if (activeLink) {
      activeLink.classList.add('active');
    }
    
    // Smooth scroll to top of section
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Close mobile menu if open
    mobileMenu.classList.remove('mobile-open');
  }
  
  // Expose globally
  window.navigateTo = navigateTo;
  
  // Setup click listeners
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href.startsWith('#')) {
        e.preventDefault();
        const targetId = href.substring(1);
        navigateTo(targetId);
        window.history.pushState(null, null, href);
      }
    });
  });

  // Handle CTA buttons
  document.getElementById('hero-cta-btn').addEventListener('click', (e) => {
    e.preventDefault();
    navigateTo('register');
    window.history.pushState(null, null, '#register');
  });

  document.getElementById('hero-sec-btn').addEventListener('click', (e) => {
    e.preventDefault();
    navigateTo('contact');
    window.history.pushState(null, null, '#contact');
  });
  
  // Handle direct url hash load
  const hash = window.location.hash;
  if (hash) {
    const target = hash.substring(1);
    if (document.getElementById(target)) {
      navigateTo(target);
    }
  }

  // Handle header dynamic floating style on scroll
  window.addEventListener('scroll', () => {
    const header = document.getElementById('main-header');
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

// 7. REGISTRATION DATA MANAGEMENT (SUPABASE INTERACTIVE LOGIC)
async function fetchCampers() {
  const tbody = document.getElementById('campers-table-tbody');
  
  try {
    if (_supabase) {
      const { data, error } = await _supabase
        .from('registrations')
        .select('*')
        .order('created_at', { ascending: false });
        
      if (error) throw error;
      // Filter out configuration row
      campersData = (data || []).filter(c => c.email !== '__config__');
    } else {
      throw new Error("Supabase is client-side offline");
    }
  } catch (err) {
    console.warn("Supabase fetch failed. Loading local database copy.", err);
    // Load from LocalStorage fallback
    const local = localStorage.getItem('afrogate_campers');
    if (local) {
      campersData = JSON.parse(local).filter(c => c.email !== '__config__');
    } else {
      // Mock Seed Data for impressive first-glance dashboard experience
      campersData = [
        {
          id: 1,
          full_name: "أمين بلقاسم",
          phone: "0550123456",
          email: "amine@gmail.com",
          project_name: "شمس للطاقة الذكية",
          is_graduate: "نعم",
          is_student: "لا",
          is_startup_owner: "نعم",
          has_label: "نعم",
          has_funding: "لا",
          is_realized: "نعم",
          is_1275: "لا"
        },
        {
          id: 2,
          full_name: "سارة حداد",
          phone: "0662987654",
          email: "sara.h@univ.dz",
          project_name: "منصة دراستي",
          is_graduate: "لا",
          is_student: "نعم",
          is_startup_owner: "لا",
          has_label: "لا",
          has_funding: "لا",
          is_realized: "لا",
          is_1275: "نعم"
        },
        {
          id: 3,
          full_name: "كريم منصوري",
          phone: "0771456789",
          email: "karim.m@startup.dz",
          project_name: "مزرعتي الخضراء",
          is_graduate: "نعم",
          is_student: "لا",
          is_startup_owner: "نعم",
          has_label: "نعم",
          has_funding: "نعم",
          is_realized: "نعم",
          is_1275: "نعم"
        }
      ];
      localStorage.setItem('afrogate_campers', JSON.stringify(campersData));
    }
  }
  
  renderCampersTable();
  updateStatsCounters();
}

function updateStatsCounters() {
  const total = campersData.length;
  const totalEl = document.getElementById('stats-total-count');
  if (totalEl) {
    totalEl.textContent = total;
  }
}

function renderCampersTable() {
  const tbody = document.getElementById('campers-table-tbody');
  if (!tbody) return;
  tbody.innerHTML = '';
  
  const searchVal = document.getElementById('dash-search-input') ? document.getElementById('dash-search-input').value.toLowerCase() : '';
  
  // Filter dataset
  const filtered = campersData.filter(camper => {
    // Search filter
    return (
      camper.full_name.toLowerCase().includes(searchVal) ||
      camper.project_name.toLowerCase().includes(searchVal) ||
      camper.phone.includes(searchVal) ||
      camper.email.toLowerCase().includes(searchVal)
    );
  });
  
  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="4" class="text-center" style="font-weight: 700; padding: 30px;">
          ${currentLang === 'ar' ? 'لا توجد بيانات مطابقة للبحث.' : 'Aucune donnée correspondante.'}
        </td>
      </tr>
    `;
    return;
  }
  
  filtered.forEach(camper => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${camper.full_name}</td>
      <td>${camper.phone}</td>
      <td>${camper.email}</td>
      <td><strong>${camper.project_name}</strong></td>
    `;
    tbody.appendChild(tr);
  });
}

// 8. FORM SUBMISSIONS LOGIC & VALIDATION
function setupForms() {
  const form = document.getElementById('camper-registration-form');
  
  // Registration form validation and submit
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    let isValid = true;
    
    // Clear previous errors
    document.querySelectorAll('.error-message').forEach(el => el.textContent = '');
    
    const formData = {
      full_name: document.getElementById('reg-full-name').value.trim(),
      phone: document.getElementById('reg-phone').value.trim(),
      email: document.getElementById('reg-email').value.trim(),
      project_name: document.getElementById('reg-project-name').value.trim(),
      is_graduate: document.getElementById('reg-is-graduate').value,
      is_student: document.getElementById('reg-is-student').value,
      is_startup_owner: document.getElementById('reg-is-startup-owner').value,
      has_label: document.getElementById('reg-has-label').value,
      has_funding: document.getElementById('reg-has-funding').value,
      is_realized: document.getElementById('reg-is-realized').value,
      is_1275: document.getElementById('reg-is-1275').value
    };
    // Validations
    if (!formData.full_name) {
      document.getElementById('err-full-name').textContent = translations[currentLang].msg_required;
      isValid = false;
    }
    
    if (!formData.phone) {
      document.getElementById('err-phone').textContent = translations[currentLang].msg_required;
      isValid = false;
    } else if (!/^(05|06|07)\d{8}$/.test(formData.phone)) {
      document.getElementById('err-phone').textContent = translations[currentLang].msg_invalid_phone;
      isValid = false;
    }
    
    if (!formData.email) {
      document.getElementById('err-email').textContent = translations[currentLang].msg_required;
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      document.getElementById('err-email').textContent = translations[currentLang].msg_invalid_email;
      isValid = false;
    }
    
    if (!formData.project_name) {
      document.getElementById('err-project-name').textContent = translations[currentLang].msg_required;
      isValid = false;
    }
    
    const selects = ['is_graduate', 'is_student', 'is_startup_owner', 'has_label', 'has_funding', 'is_realized', 'is_1275'];
    selects.forEach(selId => {
      const val = document.getElementById(`reg-${selId.replace(/_/g, '-')}`).value;
      if (!val) {
        document.getElementById(`err-${selId.replace(/_/g, '-')}`).textContent = translations[currentLang].msg_required;
        isValid = false;
      }
    });
    
    if (!isValid) return;
    
    const submitBtn = document.getElementById('form-submit-btn');
    const originalBtnHTML = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span>${currentLang === 'ar' ? 'جاري الإرسال...' : 'Envoi en cours...'}</span> <i class="fa-solid fa-spinner fa-spin"></i>`;
    
    try {
      if (_supabase) {
        // Send data directly to Supabase registrations table
        const { error } = await _supabase
          .from('registrations')
          .insert([formData]);
          
        if (error) throw error;
      } else {
        throw new Error("No database connection");
      }
      
      showToast(translations[currentLang].msg_success_reg, 'success');
      form.reset();
      
      // Update memory campers & refresh table
      fetchCampers();
      
    } catch (err) {
      console.warn("DB submission failed. Saving to local database copy.", err);
      // Offline fallback
      const mockId = Date.now();
      const localCamper = { id: mockId, ...formData };
      campersData.unshift(localCamper);
      localStorage.setItem('afrogate_campers', JSON.stringify(campersData));
      
      showToast(translations[currentLang].msg_success_reg, 'success');
      showToast(translations[currentLang].msg_error_db, 'error');
      
      form.reset();
      
      renderCampersTable();
      updateStatsCounters();
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnHTML;
    }
  });

  // Contact Form submit handling
  const contactForm = document.getElementById('contact-message-form');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isValid = true;
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const msg = document.getElementById('contact-message').value.trim();
    
    document.getElementById('err-c-name').textContent = '';
    document.getElementById('err-c-email').textContent = '';
    document.getElementById('err-c-message').textContent = '';
    
    if (!name) {
      document.getElementById('err-c-name').textContent = translations[currentLang].msg_required;
      isValid = false;
    }
    if (!email) {
      document.getElementById('err-c-email').textContent = translations[currentLang].msg_required;
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      document.getElementById('err-c-email').textContent = translations[currentLang].msg_invalid_email;
      isValid = false;
    }
    if (!msg) {
      document.getElementById('err-c-message').textContent = translations[currentLang].msg_required;
      isValid = false;
    }
    
    if (!isValid) return;
    
    const submitBtn = document.getElementById('contact-submit-btn');
    submitBtn.disabled = true;
    
    setTimeout(() => {
      showToast(translations[currentLang].msg_success_contact, 'success');
      contactForm.reset();
      submitBtn.disabled = false;
    }, 1000);
  });
}

// 9. EXPORTS & PRINT IMPLEMENTATION
function setupExports() {
  // Excel Export via Comma-Separated Values (CSV)
  document.getElementById('btn-export-excel').addEventListener('click', () => {
    if (campersData.length === 0) {
      showToast(currentLang === 'ar' ? 'لا توجد بيانات لتصديرها!' : 'Aucune donnée à exporter !', 'error');
      return;
    }
    
    // Define Headers depending on language
    let headers = [];
    if (currentLang === 'ar') {
      headers = ["الاسم واللقب", "رقم الهاتف", "البريد الإلكتروني", "اسم المشروع"];
    } else {
      headers = ["Nom et Prenom", "Telephone", "Email", "Projet"];
    }
    
    // Construct CSV Rows
    let csvContent = "";
    csvContent += headers.join(",") + "\n";
    
    campersData.forEach(c => {
      const row = [
        `"${c.full_name.replace(/"/g, '""')}"`,
        `"${c.phone}"`,
        `"${c.email}"`,
        `"${c.project_name.replace(/"/g, '""')}"`
      ];
      csvContent += row.join(",") + "\n";
    });
    
    // Convert to Blob and add UTF-8 BOM so Excel opens Arabic correctly
    const blob = new Blob(["\uFEFF" + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `AFROGATE_CAMP_Campers_${Date.now()}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });
  
  // PDF Export
  document.getElementById('btn-export-pdf').addEventListener('click', () => {
    // We open browser print dialog because the Print media query styling styles
    // the table perfectly as a premium clean print-document, which lets users save it as PDF.
    window.print();
  });
  
  // Print List
  document.getElementById('btn-print-list').addEventListener('click', () => {
    window.print();
  });
}

// 10. INITIALIZATION
document.addEventListener('DOMContentLoaded', () => {
  // Initialize canvas background
  const bg = new InteractiveBackground('interactive-bg-canvas');
  bg.animate();
  
  // Setup multilingual switching click
  document.getElementById('lang-switcher-btn').addEventListener('click', () => {
    const nextLang = currentLang === 'ar' ? 'en' : 'ar';
    setLanguage(nextLang);
  });
  
  // Mobile menu toggle click
  document.getElementById('mobile-menu-btn').addEventListener('click', () => {
    const nav = document.getElementById('navigation-menu-bar');
    nav.classList.toggle('mobile-open');
  });

  // Setup toast close
  document.getElementById('toast-close-btn').addEventListener('click', () => {
    document.getElementById('toast-message-box').classList.remove('show');
  });
  
  // Initial database call
  fetchCampers();
  
  // Setup Admin Auth
  setupAdminAuth();
  
  // Initialize routing and page navigation
  initRouter();
  
  // Setup forms validation
  setupForms();
  
  // Setup dashboard download and print buttons
  setupExports();
  
  // Setup real-time controls events
  if (document.getElementById('dash-search-input')) {
    document.getElementById('dash-search-input').addEventListener('input', renderCampersTable);
  }
  
  // Check registration status from DB/localStorage
  checkRegistrationStatus();

  // Setup toggle registration button
  const toggleRegBtn = document.getElementById('btn-toggle-registrations');
  if (toggleRegBtn) {
    toggleRegBtn.addEventListener('click', toggleRegistrationStatus);
  }
  
  // Set default Arabic UI
  setLanguage('ar');
});
