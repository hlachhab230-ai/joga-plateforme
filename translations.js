const translations = {
    fr: {
        nav_01: "Solutions",
        nav_02: "Explorer",
        nav_03: "Inclusion",
        nav_04: "Sensibilisation",
        nav_dashboard: "Tableau de Bord",
        hero_tag: "PROJET_JOGA_v1.0",
        hero_title: "Joga : Le Sport n’est pas un Luxe, <br>C’est un Droit.",
        hero_desc: "Nous construisons un pont entre les opportunités sportives et les citoyens marocains pour une société plus équitable et épanouie.",
        btn_explore: "Explorer la région",
        btn_join: "Rejoindre Joga",
        btn_login: "Se connecter",
        stat_territory: "TERRITOIRE",
        stat_rural: "Zones rurales exclues",
        stat_network: "RÉSEAU",
        stat_partners: "Clubs partenaires",
        stat_coverage: "COUVERTURE",
        stat_regions: "Régions couvertes",
        solution_title: "Nos Solutions Concrètes",
        solution_desc: "Une approche multidimensionnelle pour briser les barrières.",
        footer_copy: "© 2026 Joga - Transformation Sociale par le Sport.",
        auth_title_login: "Connexion",
        auth_title_signup: "Inscription",
        auth_email: "Email",
        auth_pass: "Mot de passe",
        auth_btn: "Continuer",
        auth_switch_login: "Pas encore de compte ? <span>S'inscrire</span>",
        auth_switch_signup: "Déjà un compte ? <span>Se connecter</span>",
        dashboard_title: "Votre Identité Sportive",
        profile_name: "Nom Complet",
        profile_sport: "Sport Préféré",
        profile_team: "Votre Équipe",
        profile_bio: "Bio / Motivations",
        profile_save: "Sauvegarder les modifications"
    },
    en: {
        nav_01: "Solutions",
        nav_02: "Explore",
        nav_03: "Inclusion",
        nav_04: "Awareness",
        nav_dashboard: "Dashboard",
        hero_tag: "PROJECT_JOGA_v1.0",
        hero_title: "Joga: Sport is not a Luxury, <br>It's a Right.",
        hero_desc: "We build a bridge between sports opportunities and Moroccan citizens for a more equitable society.",
        btn_explore: "Explore the region",
        btn_join: "Join Joga",
        btn_login: "Login",
        stat_territory: "TERRITORY",
        stat_rural: "Rural zones excluded",
        stat_network: "NETWORK",
        stat_partners: "Partner clubs",
        stat_coverage: "COVERAGE",
        stat_regions: "Regions covered",
        solution_title: "Our Concrete Solutions",
        solution_desc: "A multidimensional approach to break down barriers.",
        footer_copy: "© 2026 Joga - Social Transformation through Sport.",
        auth_title_login: "Login",
        auth_title_signup: "Sign Up",
        auth_email: "Email",
        auth_pass: "Password",
        auth_btn: "Continue",
        auth_switch_login: "No account yet? <span>Sign Up</span>",
        auth_switch_signup: "Already have an account? <span>Login</span>",
        dashboard_title: "Your Sports Identity",
        profile_name: "Full Name",
        profile_sport: "Preferred Sport",
        profile_team: "Your Team",
        profile_bio: "Bio / Motivations",
        profile_save: "Save Changes"
    },
    ar: {
        nav_01: "الحلول",
        nav_02: "استكشف",
        nav_03: "الشمولية",
        nav_04: "التوعية",
        nav_dashboard: "لوحة التحكم",
        hero_tag: "مشروع_جوغا_v1.0",
        hero_title: "جوغا: الرياضة ليست رفاهية، <br>بل هي حق.",
        hero_desc: "نحن نبني جسراً بين الفرص الرياضية والمواطنين المغاربة من أجل مجتمع أكثر إنصافاً.",
        btn_explore: "استكشف المنطقة",
        btn_join: "انضم إلى جوغا",
        btn_login: "تسجيل الدخول",
        stat_territory: "المجال الترابي",
        stat_rural: "المناطق القروية المهمشة",
        stat_network: "الشبكة",
        stat_partners: "الأندية الشريكة",
        stat_coverage: "التغطية",
        stat_regions: "الجهات المغطاة",
        solution_title: "حلولنا الملموسة",
        solution_desc: "مقاربة متعددة الأبعاد لكسر الحواجز.",
        footer_copy: "© 2026 جوغا - التحول الاجتماعي من خلال الرياضة.",
        auth_title_login: "تسجيل الدخول",
        auth_title_signup: "إنشاء حساب",
        auth_email: "البريد الإلكتروني",
        auth_pass: "كلمة المرور",
        auth_btn: "متابعة",
        auth_switch_login: "ليس لديك حساب؟ <span>سجل هنا</span>",
        auth_switch_signup: "لديك حساب بالفعل؟ <span>سجل الدخول</span>",
        dashboard_title: "هويتك الرياضية",
        profile_name: "الاسم الكامل",
        profile_sport: "الرياضة المفضلة",
        profile_team: "فريقك",
        profile_bio: "نبذة / دوافع",
        profile_save: "حفظ التغييرات"
    }
};

function changeLanguage(lang) {
    const isRtl = lang === 'ar';
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.innerHTML = translations[lang][key];
        }
    });

    localStorage.setItem('selectedLang', lang);
}

// Initialize on Load
document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('selectedLang') || 'fr';
    changeLanguage(savedLang);
});
