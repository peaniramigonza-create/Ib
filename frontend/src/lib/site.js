// Public site constants. Update these with real values.
export const COMPANY = {
    name: "IB Uniformes",
    tagline: "Vestimos la excelencia de tu equipo.",
    subtitle: "Uniformes empresariales de alta resistencia y diseño exclusivo.",
};

// Default WhatsApp number (international format, digits only).
// Update via the constant below or replace with env-driven value.
export const WHATSAPP_NUMBER = "50212345678";

export const SOCIAL = {
    facebook: "https://www.facebook.com/ibuniformes",
    instagram: "https://www.instagram.com/ib_uniformes",
    instagramHandle: "@ib_uniformes",
};

export const NAV_LINKS = [
    { label: "Inicio", href: "#inicio" },
    { label: "Línea Médica", href: "#medica" },
    { label: "Seguridad Industrial", href: "#industrial" },
    { label: "Personalizados", href: "#personalizados" },
    { label: "Nosotros", href: "#nosotros" },
];

export const MEDIA = {
    heroCarousel: [
        {
            url: "https://static.prod-images.emergentagent.com/jobs/1d05b84b-8f87-4ffa-93d5-f9c656abe329/images/6a488d0216a657efd4efebe806994fcf2a02367ddda7a22dcbfac6012f809dd6.png",
            alt: "Línea Médica - Scrubs con búhos",
            kicker: "Línea Médica",
            title: "Scrubs con carácter, comodidad de jornada larga.",
        },
        {
            url: "https://static.prod-images.emergentagent.com/jobs/1d05b84b-8f87-4ffa-93d5-f9c656abe329/images/3f94b7c4aaf49377a61273b9ec6f718dd215311e4a1d1c6253144f39dd1b9936.png",
            alt: "Seguridad Industrial - Camisas alta visibilidad",
            kicker: "Seguridad Industrial",
            title: "Cintas reflectivas, normativa cumplida, equipo protegido.",
        },
    ],
    medical: "https://images.unsplash.com/photo-1770836037350-00139eb5df96?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzl8MHwxfHNlYXJjaHwyfHxtZWRpY2FsJTIwc2NydWJzJTIwaG9zcGl0YWwlMjBwcm9mZXNzaW9uYWxzfGVufDB8fHx8MTc3NzIxMDU1NXww&ixlib=rb-4.1.0&q=85",
    industrial: "https://images.unsplash.com/photo-1762073574572-31cf6d0ebba4?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzN8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjB3b3JrZXIlMjBoaWdoJTIwdmlzaWJpbGl0eSUyMG9yYW5nZSUyMHNoaXJ0fGVufDB8fHx8MTc3NzIxMDU1Nnww&ixlib=rb-4.1.0&q=85",
    embroidery: "https://static.prod-images.emergentagent.com/jobs/1d05b84b-8f87-4ffa-93d5-f9c656abe329/images/b39be266487b2a8fea5d7804b5eff988369dd45bbde1b621ad075327598610bd.png",
    brandIcon: "https://static.prod-images.emergentagent.com/jobs/1d05b84b-8f87-4ffa-93d5-f9c656abe329/images/14db76068aa575f9037073b54c7f16cab635ad43b2f3f266d85c9e3ff6faf122.png",
    trustLogos: [
        "https://images.unsplash.com/photo-1704213684422-cd2543e560d6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwxfHxzcG9uc29yJTIwYnJhbmQlMjBsb2dvJTIwbWluaW1hbHxlbnwwfHx8fDE3NzcyMTA1NTZ8MA&ixlib=rb-4.1.0&q=85",
        "https://images.unsplash.com/photo-1618243329711-359c196ffb38?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwzfHxzcG9uc29yJTIwYnJhbmQlMjBsb2dvJTIwbWluaW1hbHxlbnwwfHx8fDE3NzcyMTA1NTZ8MA&ixlib=rb-4.1.0&q=85",
        "https://images.unsplash.com/photo-1618242579640-44870fefec88?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwyfHxzcG9uc29yJTIwYnJhbmQlMjBsb2dvJTIwbWluaW1hbHxlbnwwfHx8fDE3NzcyMTA1NTZ8MA&ixlib=rb-4.1.0&q=85",
        "https://images.pexels.com/photos/13597064/pexels-photo-13597064.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    ],
};

export function buildWhatsappUrl(message) {
    const encoded = encodeURIComponent(message);
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}
