import type { NewsLang, Topic } from '../shared/types.ts';

// English keywords are matched on word boundaries; Hebrew ones as substrings
// (Hebrew attaches prefixes like ה/ו/ב/ל/מ/ש directly to words).
const RULES: Record<Exclude<Topic, 'General'>, { en: string[]; he: string[] }> = {
  Security: {
    en: ['idf', 'military', 'army', 'missile', 'missiles', 'rocket', 'rockets', 'hamas', 'hezbollah', 'houthi', 'houthis', 'terror', 'terrorist', 'terrorists', 'airstrike', 'airstrikes', 'strike', 'strikes', 'soldier', 'soldiers', 'troops', 'war', 'drone', 'drones', 'ceasefire', 'hostage', 'hostages', 'shin bet', 'mossad', 'gunman', 'stabbing', 'shooting', 'defense', 'defence', 'nato', 'weapons', 'killed'],
    he: ['צה"ל', 'צה״ל', 'טיל', 'רקט', 'חמאס', 'חיזבאללה', 'חות\'ים', 'פיגוע', 'מחבל', 'חייל', 'לוחמ', 'מלחמ', 'ביטחונ', 'צבא', 'כטב"ם', 'שב"כ', 'מוסד', 'חטופ', 'הפסקת אש', 'יירוט', 'תקיפ', 'נהרג', 'ירי'],
  },
  Economy: {
    en: ['economy', 'economic', 'market', 'markets', 'stock', 'stocks', 'shares', 'bank', 'banks', 'inflation', 'interest rate', 'interest rates', 'shekel', 'budget', 'tax', 'taxes', 'gdp', 'prices', 'investors', 'investment', 'earnings', 'tariff', 'tariffs', 'trade', 'revenue', 'profit', 'bonds', 'oil', 'imf', 'jobs', 'wages', 'housing', 'mortgage'],
    he: ['כלכל', 'בורס', 'מניות', 'מניה', 'בנק', 'אינפלצי', 'ריבית', 'שקל', 'תקציב', 'מיסים', 'מס הכנסה', 'מחירי', 'משקיע', 'השקע', 'רווח', 'הכנסות', 'דולר', 'משכנת', 'נדל"ן', 'נדל״ן', 'שכר', 'אג"ח', 'תמ"ג', 'יצוא', 'מכס'],
  },
  Tech: {
    en: ['tech', 'technology', 'ai', 'artificial intelligence', 'startup', 'startups', 'software', 'app', 'apps', 'google', 'apple', 'microsoft', 'openai', 'nvidia', 'meta', 'amazon', 'cyber', 'cybersecurity', 'chip', 'chips', 'semiconductor', 'robot', 'robots', 'chatgpt', 'llm', 'crypto', 'bitcoin', 'saas', 'venture', 'funding round', 'smartphone', 'iphone', 'android', 'spacex', 'tesla', 'quantum'],
    he: ['הייטק', 'סטארט', 'בינה מלאכותית', 'טכנולוגי', 'סייבר', 'אפליקצי', 'גוגל', 'אפל', 'מיקרוסופט', 'אנבידיה', 'שבב', 'רובוט', 'תוכנה', 'הנפקה', 'גיוס הון', 'קריפטו', 'ביטקוין', 'סמארטפון', 'AI'],
  },
  Health: {
    en: ['health', 'hospital', 'hospitals', 'medical', 'medicine', 'doctor', 'doctors', 'nurse', 'virus', 'disease', 'vaccine', 'vaccines', 'cancer', 'patients', 'patient', 'covid', 'measles', 'outbreak', 'drug', 'drugs', 'mental health', 'nhs', 'who', 'surgery', 'obesity'],
    he: ['בריאות', 'בית חולים', 'בתי חולים', 'רפוא', 'רופא', 'נגיף', 'מחל', 'חיסונ', 'סרטן', 'מטופל', 'חולים', 'קורונה', 'חצבת', 'תרופ', 'ניתוח', 'אחות'],
  },
  Science: {
    en: ['science', 'scientist', 'scientists', 'researchers', 'astronomy', 'physicist', 'physics', 'biology', 'chemistry', 'nasa', 'telescope', 'galaxy', 'particle', 'genetics', 'genome', 'evolution', 'archaeology', 'fossil', 'dinosaurs', 'quantum physics', 'space telescope', 'nobel', 'peer-reviewed', 'scientific'],
    he: ['מדע', 'מדענ', 'מחקר', 'אסטרונומ', 'פיזיק', 'ביולוג', 'כימי', 'נאס"א', 'נאס״א', 'טלסקופ', 'גלקסי', 'גנטיק', 'אבולוצי', 'ארכיאולוג', 'מאובן', 'דינוזאור', 'חלל', 'זוכי נובל'],
  },
  Culture: {
    en: ['culture', 'film', 'films', 'movie', 'movies', 'music', 'art', 'arts', 'festival', 'celebrity', 'tv', 'television', 'eurovision', 'museum', 'singer', 'actor', 'actress', 'album', 'concert', 'oscar', 'oscars', 'netflix', 'theatre', 'theater', 'football', 'sport', 'sports', 'olympic', 'olympics', 'exhibition', 'gallery', 'dance', 'ballet'],
    he: ['תרבות', 'סרט', 'מוזיק', 'אמנות', 'פסטיבל', 'זמר', 'שחקן', 'שחקנית', 'מוזיאון', 'אירוויזיון', 'הופעה', 'אלבום', 'טלוויזי', 'תיאטרון', 'כדורגל', 'ספורט', 'אולימפי', 'תערוכ', 'גלרי', 'מחול', 'סלבס', 'בידור'],
  },
  Books: {
    en: ['book', 'books', 'novel', 'novels', 'author', 'authors', 'literature', 'literary', 'poet', 'poetry', 'poem', 'publisher', 'publishing', 'bestseller', 'memoir', 'fiction', 'nonfiction', 'bookshelf', 'short story', 'essay collection'],
    he: ['ספר ', 'ספרים', 'סופר ', 'סופרת', 'ספרות', 'שיר ', 'שירה', 'משורר', 'הוצאה לאור', 'רומן', 'נובלה', 'רב-מכר', 'רב מכר', 'ביקורת ספרים'],
  },
  Food: {
    en: ['food', 'recipe', 'recipes', 'restaurant', 'restaurants', 'cooking', 'chef', 'chefs', 'cuisine', 'cookbook', 'baking', 'dinner', 'ingredient', 'ingredients', 'kitchen', 'menu', 'gastronomy', 'wine', 'coffee'],
    he: ['אוכל', 'מתכון', 'מתכונ', 'מסעד', 'בישול', 'שף ', 'השף', 'מטבח', 'אפייה', 'אפיה', 'יין', 'קולינר', 'קינוח', 'מנה '],
  },
  Nature: {
    en: ['climate', 'environment', 'environmental', 'wildlife', 'biodiversity', 'conservation', 'forest', 'forests', 'glacier', 'pollution', 'ecology', 'ecosystem', 'endangered', 'habitat', 'emissions', 'global warming', 'nature', 'species', 'ocean', 'reef', 'wildfire', 'deforestation'],
    he: ['אקלים', 'סביב', 'טבע ', 'חיות בר', 'מגוון ביולוגי', 'שימור', 'יער', 'קרחון', 'זיהום', 'אקולוג', 'פליטות', 'התחממות', 'מינים בסכנת', 'שונית', 'שריפת יער', 'הכחדה'],
  },
  Lifestyle: {
    en: ['lifestyle', 'travel', 'traveller', 'traveler', 'tourism', 'parenting', 'interior', 'design', 'wellbeing', 'wellness', 'psychology', 'relationship', 'relationships', 'dating', 'sleep', 'fashion', 'home decor', 'garden', 'gardening', 'self-help', 'mindfulness', 'vacation', 'holiday destination'],
    he: ['אורח חיים', 'תייר', 'טיול', 'הורות', 'עיצוב', 'פנאי', 'זוגיות', 'אופנה', 'גינה', 'שינה', 'חופשה', 'נופש', 'פסיכולוג', 'לייף סטייל', 'לייפסטייל'],
  },
  Philosophy: {
    en: ['philosophy', 'philosopher', 'philosophers', 'ethics', 'ethical', 'consciousness', 'morality', 'moral', 'existential', 'metaphysics', 'stoic', 'stoicism', 'meaning of life', 'free will', 'epistemology', 'theology'],
    he: ['פילוסופ', 'אתיק', 'תודעה', 'מוסר', 'קיום', 'מטאפיז', 'סטואה', 'משמעות החיים', 'רצון חופשי', 'תיאולוג', 'הגות', 'הוגה'],
  },
  Media: {
    en: ['journalism', 'journalist', 'journalists', 'newsroom', 'press freedom', 'newspaper', 'newspapers', 'media', 'editor', 'editors', 'reporter', 'reporters', 'disinformation', 'misinformation', 'broadcast', 'broadcaster', 'publisher', 'news outlet', 'tabloid', 'press'],
    he: ['עיתונ', 'עיתונא', 'חדר חדשות', 'חופש העיתונות', 'תקשורת', 'עורך ', 'עורכת', 'כתב ', 'כתבת ', 'דיסאינפורמ', 'פייק', 'שידור', 'כלי תקשורת', 'אמצעי התקשורת'],
  },
  Politics: {
    en: ['election', 'elections', 'knesset', 'minister', 'ministers', 'government', 'coalition', 'parliament', 'president', 'netanyahu', 'vote', 'voters', 'court', 'supreme court', 'opposition', 'lawmaker', 'lawmakers', 'senate', 'congress', 'trump', 'prime minister', 'party', 'cabinet', 'bill', 'legislation', 'politics', 'political', 'diplomat', 'diplomatic', 'sanctions', 'policy'],
    he: ['כנסת', 'השר ', 'שרת ', 'שר ה', 'ממשל', 'קואליצי', 'בחירות', 'נתניהו', 'אופוזיצי', 'בג"ץ', 'בג״ץ', 'ראש הממשלה', 'מפלג', 'הצבעה', 'חוק ', 'הצעת חוק', 'פוליטי', 'יועמ"ש', 'נשיא', 'ליכוד', 'טראמפ', 'קבינט', 'ח"כ', 'ח״כ'],
  },
  World: {
    en: ['ukraine', 'russia', 'china', 'europe', 'european union', 'eu', 'un', 'united nations', 'africa', 'india', 'brazil', 'germany', 'france', 'uk', 'britain', 'syria', 'lebanon', 'iran', 'turkey', 'japan', 'korea', 'mexico', 'canada', 'australia', 'global', 'international', 'world'],
    he: ['אוקראינ', 'רוסי', 'סין', 'אירופ', 'האו"ם', 'האו״ם', 'הודו', 'גרמני', 'צרפת', 'בריטני', 'סוריה', 'לבנון', 'איראן', 'טורקי', 'יפן', 'קוריאה', 'ארה"ב', 'ארה״ב', 'בעולם', 'בינלאומי', 'וושינגטון', 'מוסקבה'],
  },
};

const CATEGORY_MAP: [RegExp, Topic][] = [
  [/(\b(politic|election|knesset|government)|פוליטי|מדיני|בחירות|כנסת)/i, 'Politics'],
  [/(\b(econom|business|market|financ|money|bank|real estate)|כלכל|עסקים|שוק ההון|נדל|צרכנות|כסף)/i, 'Economy'],
  [/(\b(tech|startup|cyber|gadget|ai|artificial|venture|apps?)\b|\btech|הייטק|טכנולוג|סטארט|סייבר)/i, 'Tech'],
  [/(\b(science|scientific|research|space|astronomy)\b|מדע|מחקר|חלל|אסטרונומ)/i, 'Science'],
  [/(\b(security|defen[cs]e|military|terror|war|idf|israel at war|hamas)\b|\bterror|ביטחון|צבא|מלחמ|צה"ל|צה״ל)/i, 'Security'],
  [/(\b(health|medic)\b|בריאות|רפוא)/i, 'Health'],
  [/(\b(books?|literature|literary|poetry|author)\b|ספרים|ספרות|שירה)/i, 'Books'],
  [/(\b(food|recipe|cooking|restaurant|chef|cuisine)\b|אוכל|מתכון|מסעד|בישול|קולינר)/i, 'Food'],
  [/(\b(climate|environment|wildlife|ecology|conservation|nature)\b|אקלים|סביב|טבע|אקולוג)/i, 'Nature'],
  [/(\b(lifestyle|travel|tourism|fashion|wellness|wellbeing|parenting|psychology)\b|אורח חיים|תייר|טיול|פנאי|אופנה|הורות|פסיכולוג)/i, 'Lifestyle'],
  [/(\b(philosoph|ethics|consciousness)\b|פילוסופ|אתיק|הגות)/i, 'Philosophy'],
  [/(\b(journalis|newsroom|press|media critic|disinformation)\b|עיתונ|תקשורת|חדר חדשות)/i, 'Media'],
  [/(\b(culture|arts?|entertainment|film|music|sports?|celeb|theatre|theater)\b|תרבות|בידור|ספורט|סלבס|אמנות)/i, 'Culture'],
  [/(\b(world|international|middle east|europe|asia|africa|americas|us news|global)\b|עולם|בעולם|חו"ל|חו״ל)/i, 'World'],
];

const SPECIALIST: ReadonlySet<Topic> = new Set(['Economy', 'Tech', 'Health', 'Science', 'Culture', 'Books', 'Food', 'Nature', 'Lifestyle', 'Philosophy', 'Media']);

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const EN_REGEX = Object.fromEntries(
  Object.entries(RULES).map(([t, r]) => [t, r.en.map((k) => new RegExp(`\\b${escapeRe(k)}\\b`, 'i'))]),
) as Record<string, RegExp[]>;

export function classify(title: string, summary: string, categories: string[], lang: NewsLang, fallback: Topic): Topic {
  const scores = new Map<Topic, number>();
  const add = (t: Topic, n: number) => scores.set(t, (scores.get(t) || 0) + n);

  for (const c of categories) {
    for (const [re, topic] of CATEGORY_MAP) if (re.test(c)) { add(topic, 3); break; }
  }
  const headline = title;
  const body = summary.slice(0, 600);
  for (const [topic, rule] of Object.entries(RULES) as [Exclude<Topic, 'General'>, { en: string[]; he: string[] }][]) {
    if (lang === 'en') {
      for (const re of EN_REGEX[topic]) {
        if (re.test(headline)) add(topic, 2);
        else if (re.test(body)) add(topic, 1);
      }
    } else {
      for (const k of rule.he) {
        if (headline.includes(k)) add(topic, 2);
        else if (body.includes(k)) add(topic, 1);
      }
      // Hebrew posts sometimes contain English tech words
      for (const re of EN_REGEX[topic]) if (re.test(headline)) add(topic, 1);
    }
  }
  if (scores.size === 0) {
    // No signal at all: specialist desks keep their desk, general desks → General.
    return SPECIALIST.has(fallback) ? fallback : 'General';
  }
  // Light bias toward the newsroom's own desk so weak signals don't flip it.
  add(fallback, 1.5);
  // "World" is a weak catch-all signal for Israeli outlets.
  if (scores.has('World') && fallback !== 'World') scores.set('World', (scores.get('World') || 0) * 0.6);

  let best: Topic = fallback;
  let bestScore = 0;
  for (const [t, s] of scores) if (s > bestScore) { best = t; bestScore = s; }
  return bestScore >= 1.5 ? best : 'General';
}
