// ─────────────────────────────────────────────────────────────────────
// CONFIGURATION — replace with your Firebase database URL after setup
// ─────────────────────────────────────────────────────────────────────
const FIREBASE_URL = 'https://hausarzt-paul-nica-default-rtdb.europe-west1.firebasedatabase.app/';
// ─────────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', function () {

    // ── TRANSLATIONS ─────────────────────────────────────────────────

    const translations = {
        de: {
            nav_home: "Startseite",
            nav_about: "Über uns",
            nav_contact: "Kontakt",

            location_text_title: "Standort",
            language_text_header: "Limbă",

            banner_title: "Ihre Gesundheit liegt uns am Herzen",
            banner_text: "In unserer Praxis bieten wir Ihnen umfassende medizinische Versorgung und individuelle Betreuung und Behandlung. Ob allgemeine Gesundheitsvorsorge oder spezialisierte Behandlungen – wir sind für Sie da.",

            about_title: "Über die Praxis",
            about_text: "Unsere Praxis konzentriert sich auf die allgemeine medizinische Versorgung von Patienten. In einer freundlichen und barrierefreien Umgebung bieten wir Ihnen kompetente und individuelle Betreuung und Behandlung. Unser Team, unter der Leitung eines erfahrenen Hausarztes, hilft Ihnen bei der Diagnose und Behandlung häufiger Gesundheitsprobleme. Wir legen großen Wert auf eine vertrauensvolle Beziehung zu unseren Patienten und bieten eine umfassende Betreuung und Behandlung in allen alltäglichen Gesundheitsfragen.",

            praxis_services_text: "Medizinische Dienstleistungen",
            book_appointment: "Termin buchen",

            // Vacation banner
            vacation_title: "Praxisurlaub",
            vacation_closed: "Unsere Praxis ist vom {start} bis einschließlich {end} geschlossen.",
            vacation_vertretung: "Vertretung",
            vacation_dismiss: "Schließen",

            treatments: [
                {
                    number: "01",
                    title: "Allgemeine Gesundheitsvorsorge",
                    text: "Umfassende Behandlung und Betreuung der Patienten, unter Berücksichtigung ihres familiären und sozialen Umfeldes, in Notfall-, Akut- und Langzeitversorgungssituationen."
                },
                {
                    number: "02",
                    title: "Diagnose und Behandlung häufiger Erkrankungen",
                    text: "Behandlung von Beschwerden wie Erkältungen, Infektionen, Bluthochdruck und anderen häufig auftretenden Gesundheitsproblemen."
                },
                {
                    number: "03",
                    title: "Impfungen und Reiseberatung",
                    text: "Beratung zu Schutzimpfungen und individuelle Gesundheitsberatung für Reisen."
                },
                {
                    number: "04",
                    title: "Familienmedizin",
                    text: "Umfassende Betreuung und Behandlung von Patienten einschließlich Erwachsene und Senioren."
                }
            ],

            footer_address: "Adresse",
            footer_useful_links: "Nützliche Links",
            footer_useful_links_home: "Startseite",
            footer_useful_links_about: "Über uns",
            footer_useful_links_contact: "Kontakt",
            footer_schedule_text: "Öffnungszeiten",
            footer_closed_text: "Geschlossen",
            footer_monday_text: "Montag: ",
            footer_tuesday_text: "Dienstag: ",
            footer_wednesday_text: "Mittwoch: ",
            footer_thursday_text: "Donnerstag: ",
            footer_friday_text: "Freitag: ",
            footer_saturday_text: "Samstag: ",
            footer_sunday_text: "Sonntag: "
        },
        ro: {
            nav_home: "Acasă",
            nav_about: "Despre noi",
            nav_contact: "Contact",

            location_text_title: "Locație",
            language_text_header: "Sprache",

            banner_title: "Grija noastră, sănătatea dumneavoastră",
            banner_text: "La cabinetul nostru, vă oferim servicii medicale complete și îngrijire personalizată. Indiferent dacă este vorba de prevenție sau tratamente specializate, suntem aici pentru dumneavoastră.",

            about_title: "Despre cabinetul medical",
            about_text: "Cabinetul nostru se concentrează pe îngrijirea medicală generală a pacienților. Într-un mediu prietenos și accesibil, vă oferim asistență și tratament competent și personalizat. Echipa noastră, sub conducerea unui medic de familie experimentat, vă ajută în diagnosticarea și tratarea problemelor comune de sănătate. Punem un mare accent pe o relație de încredere cu pacienții noștri și oferim îngrijire și tratament complet pentru toate problemele cotidiene de sănătate.",

            praxis_services_text: "Servicii Medicale",
            book_appointment: "Programare online",

            // Vacation banner
            vacation_title: "Concediu de cabinet",
            vacation_closed: "Cabinetul nostru este închis în perioada {start} – {end}.",
            vacation_vertretung: "Înlocuitor",
            vacation_dismiss: "Închide",

            treatments: [
                {
                    number: "01",
                    title: "Îngrijire generală a sănătății",
                    text: "Tratament și îngrijire cuprinzătoare a pacienților, ținând cont de contextul lor familial și social, în situații de urgență, acute și de îngrijire pe termen lung."
                },
                {
                    number: "02",
                    title: "Diagnostic și tratament pentru afecțiuni comune",
                    text: "Tratamentul afecțiunilor frecvente, precum răcelile, infecțiile, hipertensiunea și alte probleme de sănătate des întâlnite."
                },
                {
                    number: "03",
                    title: "Vaccinări și consiliere pentru călătorii",
                    text: "Consiliere privind vaccinările necesare și sfaturi de sănătate personalizate pentru călătorii."
                },
                {
                    number: "04",
                    title: "Medicină de familie",
                    text: "Îngrijire și tratament complet pentru pacienți, inclusiv adulți și seniori."
                }
            ],

            footer_address: "Adresă",
            footer_useful_links: "Link-uri utile",
            footer_useful_links_home: "Acasă",
            footer_useful_links_about: "Despre noi",
            footer_useful_links_contact: "Contact",
            footer_schedule_text: "Program",
            footer_closed_text: "Închis",
            footer_monday_text: "Luni: ",
            footer_tuesday_text: "Marți: ",
            footer_wednesday_text: "Miercuri: ",
            footer_thursday_text: "Joi: ",
            footer_friday_text: "Vineri: ",
            footer_saturday_text: "Sâmbătă: ",
            footer_sunday_text: "Duminică: "
        }
    };

    // ── VACATION BANNER ───────────────────────────────────────────────

    // Cached vacation data — fetched once, re-used when language switches
    let vacationData = null;

    function formatDate(dateStr, lang) {
        const locale = lang === 'ro' ? 'ro-RO' : 'de-DE';
        // Add T00:00:00 to avoid timezone shifting the date by one day
        return new Intl.DateTimeFormat(locale, {
            day: 'numeric', month: 'long', year: 'numeric'
        }).format(new Date(dateStr + 'T00:00:00'));
    }

    function renderVacationBanner(lang, data) {
        const banner = document.getElementById('vacation_banner');
        if (!banner) return;

        // Don't show if no active vacation
        if (!data || data.active !== true) return;

        // Don't show if today is outside the vacation period (auto-expires)
        // TO (now also checks time for same-day expiry):
        const now = new Date();
        const today = now.toISOString().split('T')[0];
        if (today < data.startDate || today > data.endDate) return;

        // If today is the start date and startTime is set, don't show before that time
        if (today === data.startDate && data.startTime) {
            if (now < new Date(today + 'T' + data.startTime + ':00')) return;
        }
        // If today is the end date and endTime is set, hide after that time
        if (today === data.endDate && data.endTime) {
            if (now > new Date(today + 'T' + data.endTime + ':00')) return;
}

        const t = translations[lang];

        // Title
        document.getElementById('vacation_title').textContent = t.vacation_title;

        // Dates sentence
        const start = formatDate(data.startDate, lang);
        const end   = formatDate(data.endDate, lang);
        document.getElementById('vacation_dates').textContent =
            t.vacation_closed.replace('{start}', start).replace('{end}', end);

        // Vertretung — only shown when at least one field exists
        const vertEl = document.getElementById('vacation_vertretung');
        const parts  = [];
        if (data.name)    parts.push(data.name);
        if (data.address) parts.push(data.address);
        if (data.phone)   parts.push(data.phone);

        if (parts.length > 0) {
            vertEl.textContent = t.vacation_vertretung + ': ' + parts.join(' · ');
            vertEl.style.display = 'block';
        } else {
            vertEl.style.display = 'none';
        }


        banner.style.display = 'block';
    }

    async function fetchVacationData() {
        // Skip if Firebase hasn't been configured yet
        if (!FIREBASE_URL || FIREBASE_URL === 'YOUR_FIREBASE_DATABASE_URL') return;

        try {
            const res = await fetch(FIREBASE_URL.replace(/\/$/, '') + '/vacation.json');
            if (!res.ok) return;
            vacationData = await res.json();
            const currentLang = localStorage.getItem('selectedLanguage') || 'de';
            renderVacationBanner(currentLang, vacationData);
        } catch (e) {
            // Fail silently — vacation banner is non-critical
            console.warn('Could not load vacation data:', e);
        }
    }

    // ── MAIN TRANSLATIONS ─────────────────────────────────────────────

    function applyTranslations(lang) {
        if (!translations[lang]) return;
        const t = translations[lang];

        try {
            document.documentElement.lang = lang;

            // Header
            const locationHeader = document.getElementById('location_header');
            if (locationHeader) locationHeader.textContent = t.location_text_title;

            const languageLabel = document.getElementById('language_label_header');
            if (languageLabel) languageLabel.textContent = t.language_text_header;

            // Navigation (main navbar)
            const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
            if (navLinks.length >= 3) {
                navLinks[0].textContent = t.nav_home;
                navLinks[1].textContent = t.nav_about;
                navLinks[2].textContent = t.nav_contact;
            }

            // Navigation (custom menu)
            const customMenuLinks = document.querySelectorAll('.custom_menu ul li a');
            if (customMenuLinks.length >= 3) {
                customMenuLinks[0].textContent = t.nav_home;
                customMenuLinks[1].textContent = t.nav_about;
                customMenuLinks[2].textContent = t.nav_contact;
            }

            // Banner
            const bannerTitle = document.querySelector('.banner_taital');
            if (bannerTitle) bannerTitle.textContent = t.banner_title;

            const bannerText = document.querySelector('.banner_text');
            if (bannerText) bannerText.textContent = t.banner_text;

            // All booking button labels (banner + footer + floating)
            document.querySelectorAll('.book_appointment_text').forEach(el => {
                el.textContent = t.book_appointment;
            });

            // About
            const aboutTitle = document.querySelector('.about_taital');
            if (aboutTitle) aboutTitle.textContent = t.about_title;

            const aboutText = document.querySelector('.about_text');
            if (aboutText) aboutText.textContent = t.about_text;

            // Services title
            const praxisService = document.getElementById('praxis_services');
            if (praxisService) praxisService.textContent = t.praxis_services_text;

            // Service boxes
            const treatmentBoxes = document.querySelectorAll('.treatment_section_2 .row .col-lg-3');
            if (treatmentBoxes.length === t.treatments.length) {
                treatmentBoxes.forEach((box, i) => {
                    const tr = t.treatments[i];
                    const numberEl = box.querySelector('.number_text');
                    const titleEl  = box.querySelector('.care_text');
                    const textEl   = box.querySelector('.treatment_text');
                    if (numberEl) numberEl.textContent = tr.number;
                    if (titleEl)  titleEl.textContent  = tr.title;
                    if (textEl)   textEl.textContent   = tr.text;
                });
            }

            // Location heading
            const locationFooter = document.getElementById('location_footer');
            if (locationFooter) locationFooter.textContent = t.location_text_title;

            // Footer - address
            const addressTitle = document.getElementById('address');
            if (addressTitle) addressTitle.textContent = t.footer_address;

            // Footer - useful links
            const helpfulLinks = document.getElementById('helpfulLinks');
            if (helpfulLinks) helpfulLinks.textContent = t.footer_useful_links;

            const homeLink    = document.getElementById('home');
            const aboutLink   = document.getElementById('about');
            const contactLink = document.getElementById('contact');
            if (homeLink)    homeLink.textContent    = t.footer_useful_links_home;
            if (aboutLink)   aboutLink.textContent   = t.footer_useful_links_about;
            if (contactLink) contactLink.textContent = t.footer_useful_links_contact;

            // Footer - schedule
            const schedule = document.getElementById('schedule');
            if (schedule) schedule.textContent = t.footer_schedule_text;

            const days = {
                monday:    t.footer_monday_text,
                tuesday:   t.footer_tuesday_text,
                wednesday: t.footer_wednesday_text,
                thursday:  t.footer_thursday_text,
                friday:    t.footer_friday_text,
                saturday:  t.footer_saturday_text,
                sunday:    t.footer_sunday_text
            };

            for (const [id, text] of Object.entries(days)) {
                const el = document.getElementById(id);
                if (el) el.textContent = text;
            }

            const satClosed = document.getElementById('saturday_closed');
            if (satClosed) satClosed.textContent = t.footer_closed_text;

            const sunClosed = document.getElementById('sunday_closed');
            if (sunClosed) sunClosed.textContent = t.footer_closed_text;

            // Re-render vacation banner in new language (uses cached data, no new fetch)
            if (vacationData) {
                // Reset visibility so renderVacationBanner can re-evaluate
                const banner = document.getElementById('vacation_banner');
                if (banner && banner.style.display !== 'none') {
                    renderVacationBanner(lang, vacationData);
                }
            }

        } catch (error) {
            console.error('Error applying translations:', error);
        }
    }

    function updateFlags(lang) {
        const langDeImg = document.getElementById('lang-de');
        const langRoImg = document.getElementById('lang-ro');
        if (langDeImg && langRoImg) {
            langDeImg.style.display = lang === 'de' ? 'none' : 'inline-block';
            langRoImg.style.display = lang === 'ro' ? 'none' : 'inline-block';
        }
    }

    window.switchLanguage = function (lang) {
        localStorage.setItem('selectedLanguage', lang);
        applyTranslations(lang);
        updateFlags(lang);
    };

    // ── INIT ──────────────────────────────────────────────────────────

    const savedLanguage = localStorage.getItem('selectedLanguage') || 'de';
    applyTranslations(savedLanguage);
    updateFlags(savedLanguage);

    // Fetch vacation data from Firebase (non-blocking)
    fetchVacationData();

    // Smooth scroll for Kontakt nav link
    const scrollBtn = document.getElementById('scroll-to-bottom');
    if (scrollBtn) {
        scrollBtn.addEventListener('click', function (e) {
            e.preventDefault();
            window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
        });
    }

    // Floating booking button: show after scrolling past the banner
    const floatingBtn = document.getElementById('floating_book_btn');
    if (floatingBtn) {
        window.addEventListener('scroll', function () {
            floatingBtn.classList.toggle('visible', window.scrollY > 400);
        }, { passive: true });
    }
});