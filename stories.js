// Four walks through the day. Every stop is a minute in which you can really see them.
const list = s => s.split(' ');
export const STORIES = {
  kefir: { uk: ['Кефір', 'Один кіт, сім домівок, сім сніданків', 'Кефір знову прийде о'], en: ['Kefir', 'One cat, seven homes, seven breakfasts', 'Kefir is back at'], face: '1020', at: 24, stops: list('0650 0715 0755 0835 0930 1020 1111 1945 2345') },
  bruno: { uk: ['Бруно', 'Одинадцять годин на волі', 'Бруно знову пробіжить о'], en: ['Bruno', 'Eleven hours on the loose', 'Bruno runs by again at'], face: '1645', at: 30, stops: list('0804 0805 0925 1055 1146 1220 1315 1316 1451 1510 1645 1735 1821 1924 1926') },
  ruta: { uk: ['Рута і Тео', 'Двоє, які весь день розминаються', 'Рута і Тео знову поруч о'], en: ['Ruta and Teo', 'Two people who keep missing each other', 'Ruta and Teo come close again at'], face: '1305', at: 30, stops: list('0912 1026 1147 1305 1433 1518 1740 1852 2036 2310 2311 2313') },
  orange: { uk: ['Апельсин', 'З рук у руки через усе місто', 'Апельсин знову з’явиться о'], en: ['The orange', 'From hand to hand across the city', 'The orange turns up again at'], face: '2118', at: 24, stops: list('0000 0044 0045 0110 0157 0222 0248 0255 0316 0317 0438 0439 0525 0622 0655 0724 0750 0753 0826 0848 0933 0957 1036 1048 1129 1138 1225 1240 1322 1351 1426 1452 1518 1530 1622 1652 1727 1735 1815 1834 1912 1948 2024 2025 2118 2153 2209 2235 2346 2352') },
};
// who is on stage in this minute, and when do they come back today?
export const again = id => { for (const key of ['kefir', 'bruno', 'ruta', 'orange']) { const s = STORIES[key].stops, i = s.indexOf(id); if (i >= 0 && i < s.length - 1) return { key, at: s[i + 1] }; } return null; };
