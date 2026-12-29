export const SITE_NAME = "Fire Remnant Clan";
export const SITE_SHORT_NAME = "FRC";
export const SITE_ALT_NAMES = ["FRC", "Fire Remnant Clan (FRC)"] as const;
export const SITE_SLOGAN =
  "Preserved by Grace \u2022 Ignited by Fire \u2022 United in Purpose";
export const SITE_DOMAIN = "ogyantomprayer.works";
export const SITE_URL = `https://${SITE_DOMAIN}`;
export const SITE_LOGO_PATH = "/icon.png";
export const SITE_BRAND_LOGO_PATH = "/brand/fire-remnant-clan-logo.png";
export const SITE_OG_IMAGE_PATH = "/opengraph-image";

export const SITE_DESCRIPTION =
  "Fire Remnant Clan (FRC) is an online prayer ministry led by Watchman Opanin Thomas. Preserved by Grace, Ignited by Fire, United in Purpose: connecting people through prayer, testimony, formation, and practical compassion.";

export const SITE_KEYWORDS = [
  "Fire Remnant Clan",
  "FRC",
  "Fire Remnant Clan FRC",
  "Preserved by Grace Ignited by Fire United in Purpose",
  "remnant clan prayer ministry",
  "Watchman Opanin Thomas",
  "Opanin Thomas prayer ministry",
  "Chief Prayer Warrior Opanin Thomas",
  "online prayer ministry",
  "online Christian prayer ministry",
  "online prayer community",
  "prayer request",
  "send prayer request online",
  "confidential prayer request",
  "prayer clan",
  "Fire Remnant Clan Ghana",
  "Christian prayer community",
  "Christian intercession online",
  "Ghana prayer ministry",
  "Ghana Christian ministry",
  "African prayer ministry",
  "testimonies",
  "Christian testimonies",
  "answered prayer testimonies",
  "online intercession",
  "morning prayer watch",
  "evening prayer watch",
  "prayer watch",
  "intercessory prayer",
  "Bible prayer support",
  "Bible encouragement",
  "Christian devotional teaching",
  "Holy Spirit prayer ministry",
  "prayer warriors",
  "WhatsApp prayer group",
  "Telegram prayer community",
  "Google Meet prayer gathering",
  "Christian giving",
  "widows and orphans support",
  "faith formation",
  "spiritual covering",
  "pray with me online",
];

export const SITE_SOCIAL_PROFILES = [
  "https://www.tiktok.com/@opaninnie?_r=1&_t=ZS-95wZ5cjczd2",
  "https://www.facebook.com/share/1BFv2UEMJZ/",
] as const;

export function absoluteUrl(path = "/") {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalizedPath}`;
}
