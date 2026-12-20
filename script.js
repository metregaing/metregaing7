/* ==========================================================================
   1. CONFIGURATION (UPDATE YOUR WHATSAPP NUMBER HERE)
========================================================================== */
// Enter your WhatsApp number with country code, no "+" or spaces (e.g. "17205550199")
const ARTIST_WHATSAPP_NUMBER = "15155145474";

/* ==========================================================================
   2. MULTI-LANGUAGE DICTIONARY (ENGLISH, FRENCH, SWAHILI)
========================================================================== */
const translations = {
    en: {
        shareBtn: "Share / QR",
        tagline: "Recording Artist • Music, Videos & Bookings",
        aboutBtn: "About & Bio",
        bookBtn: "Book Now",
        ytSub: "Watch official music & videos",
        igSub: "Follow @metr_egaing7",
        fbSub: "Connect on official page",
        waSub: "Direct bookings & inquiries",
        bioTitle: "About MetreGaing 7",
        roleLabel: "Role",
        roleValue: "Recording Artist",
        basedLabel: "Based In",
        styleLabel: "Style",
        bookingsLabel: "Bookings",
        bookingsValue: "Open Worldwide",
        bioParagraph: "MetreGaing 7 is an independent recording artist and visual storyteller crafting high-energy tracks rooted in real-life experiences and bold rhythms. Combining authentic lyrics with dynamic visuals, MetreGaing 7 brings an unforgettable presence to both studio releases and live stages.",
        tagLive: "Live Performance",
        tagFeatures: "Song Features",
        tagPress: "Press & Interviews",
        bioCta: "Request Booking or Feature",
        bookTitle: "Book MetreGaing 7",
        inquiryLabel: "Inquiry Type",
        optShow: "Live Show / Event Booking",
        optFeature: "Song Feature / Collaboration",
        optPress: "Interview / Media Press",
        nameLabel: "Your Name or Organization",
        detailsLabel: "Event Date, City & Details",
        submitBooking: "Send Inquiry via WhatsApp",
        shareTitle: "Share Page",
        shareSub: "Scan to open MetreGaing 7's official links",
        copyBtn: "Copy Link",
        copiedBtn: "Copied!",
        nativeShareBtn: "Share"
    },
    fr: {
        shareBtn: "Partager / QR",
        tagline: "Artiste • Musique, Vidéos & Réservations",
        aboutBtn: "À propos & Bio",
        bookBtn: "Réserver",
        ytSub: "Regarder les clips officiels",
        igSub: "Suivre @metr_egaing7",
        fbSub: "Rejoindre la page officielle",
        waSub: "Réservations et contacts directs",
        bioTitle: "À propos de MetreGaing 7",
        roleLabel: "Rôle",
        roleValue: "Artiste Interprète",
        basedLabel: "Basé à",
        styleLabel: "Style",
        bookingsLabel: "Réservations",
        bookingsValue: "Ouvert dans le monde",
        bioParagraph: "MetreGaing 7 est un artiste indépendant et conteur visuel qui crée des morceaux pleins d'énergie inspirés d'expériences réelles et de rythmes audacieux. Alliant des paroles authentiques à des visuels dynamiques, MetreGaing 7 apporte une présence inoubliable en studio comme sur scène.",
        tagLive: "Spectacles Live",
        tagFeatures: "Collaborations",
        tagPress: "Presse & Interviews",
        bioCta: "Demander une réservation",
        bookTitle: "Réserver MetreGaing 7",
        inquiryLabel: "Type de demande",
        optShow: "Concert / Événement Live",
        optFeature: "Collaboration Musicale",
        optPress: "Interview / Presse Média",
        nameLabel: "Votre nom ou organisation",
        detailsLabel: "Date, ville et détails",
        submitBooking: "Envoyer via WhatsApp",
        shareTitle: "Partager la page",
        shareSub: "Scannez pour ouvrir les liens de MetreGaing 7",
        copyBtn: "Copier le lien",
        copiedBtn: "Copié !",
        nativeShareBtn: "Partager"
    },
    sw: {
        shareBtn: "Shiriki / QR",
        tagline: "Msanii • Muziki, Video & Bookings",
        aboutBtn: "Kuhusu & Wasifu",
        bookBtn: "Weka Booking",
        ytSub: "Tazama nyimbo na video rasmi",
        igSub: "Tufuate @metr_egaing7",
        fbSub: "Ungana kwenye ukurasa rasmi",
        waSub: "Mawasiliano na booking za moja kwa moja",
        bioTitle: "Kuhusu MetreGaing 7",
        roleLabel: "Wadhifa",
        roleValue: "Msanii wa Muziki",
        basedLabel: "Makazi",
        styleLabel: "Mtindo",
        bookingsLabel: "Bookings",
        bookingsValue: "Wazi Duniani Kote",
        bioParagraph: "MetreGaing 7 ni msanii huru wa muziki anayetengeneza nyimbo zenye nguvu zinazotokana na maisha halisi na midundo ya kipekee. Akichanganya mashairi halisi na video za kuvutia, MetreGaing 7 huleta burudani isiyosahaulika studio na jukwaani.",
        tagLive: "Maonyesho ya Live",
        tagFeatures: "Collabo za Nyimbo",
        tagPress: "Mahojiano & Habari",
        bioCta: "Omba Booking au Collabo",
        bookTitle: "Weka Booking na MetreGaing 7",
        inquiryLabel: "Aina ya Ombi",
        optShow: "Show ya Live / Tamasha",
        optFeature: "Collabo ya Wimbo",
        optPress: "Mahojiano / Vyombo vya Habari",
        nameLabel: "Jina Lako au Kampuni",
        detailsLabel: "Tarehe, Mji na Maelezo",
        submitBooking: "Tuma Kupitia WhatsApp",
        shareTitle: "Shiriki Ukurasa",
        shareSub: "Scan kufungua linki rasmi za MetreGaing 7",
        copyBtn: "Nakili Linki",
        copiedBtn: "Imenakiliwa!",
        nativeShareBtn: "Shiriki"
    }
};

let currentLang = "en";

/* ==========================================================================
   3. LANGUAGE SWITCHER LOGIC
========================================================================== */
const langButtons = document.querySelectorAll(".lang-btn");

function setLanguage(lang) {
    currentLang = lang;
    const dict = translations[lang] || translations.en;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (dict[key]) {
            el.textContent = dict[key];
        }
    });

    langButtons.forEach((btn) => {
        btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });
}

langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        setLanguage(btn.getAttribute("data-lang"));
    });
});

/* ==========================================================================
   4. MODAL CONTROLS (OPEN, CLOSE, SWITCH, BACKDROP CLICK, ESC KEY)
========================================================================== */
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add("show");
    }
}

function closeAllModals() {
    document.querySelectorAll(".modal-backdrop").forEach((modal) => {
        modal.classList.remove("show");
    });
}

document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
        openModal(btn.getAttribute("data-open-modal"));
    });
});

document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", closeAllModals);
});

document.querySelectorAll("[data-switch-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-switch-modal");
        closeAllModals();
        openModal(targetId);
    });
});

document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) {
            closeAllModals();
        }
    });
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closeAllModals();
    }
});

/* ==========================================================================
   5. BOOKING FORM SUBMISSION -> OPENS WHATSAPP MESSAGE
========================================================================== */
const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const type = document.getElementById("inquiryType").value;
        const name = document.getElementById("senderName").value.trim();
        const details = document.getElementById("eventDetails").value.trim();

        const message =
            `Hello MetreGaing 7,\n\n` +
            `*Inquiry Type:* ${type}\n` +
            `*From:* ${name}\n` +
            `*Details:* ${details}`;

        const baseUrl = ARTIST_WHATSAPP_NUMBER
            ? `https://wa.me/${ARTIST_WHATSAPP_NUMBER}`
            : `https://wa.me`;

        const whatsappUrl = `${baseUrl}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
        closeAllModals();
    });
}

/* ==========================================================================
   6. QR CODE GENERATOR & SHARE / COPY LINK BUTTONS
========================================================================== */
const qrImage = document.getElementById("qrImage");
const copyLinkBtn = document.getElementById("copyLinkBtn");
const nativeShareBtn = document.getElementById("nativeShareBtn");

// Automatically generates QR code for whatever live URL the page is hosted on
const pageUrl = window.location.href;
if (qrImage) {
    qrImage.src = `https://qrserver.com{encodeURIComponent(pageUrl)}`;
}

if (copyLinkBtn) {
    copyLinkBtn.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(pageUrl);
            const dict = translations[currentLang] || translations.en;
            copyLinkBtn.textContent = dict.copiedBtn;
            setTimeout(() => {
                copyLinkBtn.textContent = dict.copyBtn;
            }, 2000);
        } catch (err) {
            alert("Link: " + pageUrl);
        }
    });
}

if (nativeShareBtn) {
    nativeShareBtn.addEventListener("click", async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: "MetreGaing 7 | Official Artist Links",
                    text: "Check out MetreGaing 7's official music, videos & booking links:",
                    url: pageUrl
                });
            } catch (err) {
                // User cancelled share dialog
            }
        } else {
            copyLinkBtn.click();
        }
    });
}
