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
            url: "https://customer-assets.emergentagent.com/job_team-wear-design/artifacts/cmlpmeq6_IMG_6755-scaled.jpg",
            alt: "Línea Médica - Scrubs verde y negro",
            kicker: "Línea Médica",
            title: "Scrubs con carácter, comodidad de jornada larga.",
        },
        {
            url: "https://customer-assets.emergentagent.com/job_team-wear-design/artifacts/bz3ezydj_Seg-Ind-1024x682.jpg",
            alt: "Seguridad Industrial - Camisas alta visibilidad",
            kicker: "Seguridad Industrial",
            title: "Cintas reflectivas, normativa cumplida, equipo protegido.",
        },
    ],
    medical: "https://customer-assets.emergentagent.com/job_team-wear-design/artifacts/cmlpmeq6_IMG_6755-scaled.jpg",
    industrial: "https://customer-assets.emergentagent.com/job_team-wear-design/artifacts/o6h60j7x_uniformes-para-seguridad-industrias-1024x1024.jpg",
    embroidery: "https://static.prod-images.emergentagent.com/jobs/1d05b84b-8f87-4ffa-93d5-f9c656abe329/images/b39be266487b2a8fea5d7804b5eff988369dd45bbde1b621ad075327598610bd.png",
    brandIcon: "https://customer-assets.emergentagent.com/job_team-wear-design/artifacts/tix9y7p5_1777209475850.jpg",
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
