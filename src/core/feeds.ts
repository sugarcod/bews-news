import type { SourceInfo } from '../shared/types.ts';

export const SOURCES: SourceInfo[] = [
  // English — Israel
  { id: 'toi', name: 'Times of Israel', url: 'https://www.timesofisrael.com/feed/', lang: 'en', topic: 'Politics', region: 'israel', color: '#1F4E8C', monogram: 'TI', site: 'timesofisrael.com' },
  { id: 'ynetnews', name: 'Ynetnews', url: 'https://www.ynet.co.il/Integration/StoryRss3082.xml', lang: 'en', topic: 'Politics', region: 'israel', color: '#D7261E', monogram: 'yn', site: 'ynetnews.com' },
  { id: 'jpost', name: 'Jerusalem Post', url: 'https://www.jpost.com/rss/rssfeedsfrontpage.aspx', lang: 'en', topic: 'Politics', region: 'israel', color: '#13294B', monogram: 'JP', site: 'jpost.com' },
  { id: 'globes-en', name: 'Globes', url: 'https://en.globes.co.il/WebService/Rss/RssFeeder.asmx/FeederNode?iID=1725', lang: 'en', topic: 'Economy', region: 'israel', color: '#0E7C66', monogram: 'G', site: 'en.globes.co.il' },
  { id: 'haaretz-en', name: 'Haaretz', url: 'https://www.haaretz.com/srv/haaretz-latest-headlines', lang: 'en', topic: 'Politics', region: 'israel', color: '#111111', monogram: 'HZ', site: 'haaretz.com' },
  { id: 'jns', name: 'JNS', url: 'https://www.jns.org/feed/', lang: 'en', topic: 'Politics', region: 'israel', color: '#1B4F72', monogram: 'JNS', site: 'jns.org' },
  { id: 'inn', name: 'Israel National News', url: 'https://www.israelnationalnews.com/Rss.aspx?act=.1', lang: 'en', topic: 'Politics', region: 'israel', color: '#1E6B3A', monogram: 'INN', site: 'israelnationalnews.com' },
  { id: 'almonitor', name: 'Al-Monitor', url: 'https://www.al-monitor.com/rss', lang: 'en', topic: 'Politics', region: 'israel', color: '#8A6A2F', monogram: 'AM', site: 'al-monitor.com' },
  // English — world / business / tech / health
  { id: 'bbc-world', name: 'BBC World', url: 'https://feeds.bbci.co.uk/news/world/rss.xml', lang: 'en', topic: 'World', region: 'world', color: '#B80000', monogram: 'BBC', site: 'bbc.com' },
  { id: 'bbc-business', name: 'BBC Business', url: 'https://feeds.bbci.co.uk/news/business/rss.xml', lang: 'en', topic: 'Economy', region: 'world', color: '#8C1D18', monogram: 'BBC', site: 'bbc.com' },
  { id: 'bbc-health', name: 'BBC Health', url: 'https://feeds.bbci.co.uk/news/health/rss.xml', lang: 'en', topic: 'Health', region: 'world', color: '#9B1D4A', monogram: 'BBC', site: 'bbc.com' },
  { id: 'guardian-world', name: 'The Guardian', url: 'https://www.theguardian.com/world/rss', lang: 'en', topic: 'World', region: 'world', color: '#052962', monogram: 'G', site: 'theguardian.com' },
  { id: 'aljazeera', name: 'Al Jazeera', url: 'https://www.aljazeera.com/xml/rss/all.xml', lang: 'en', topic: 'World', region: 'world', color: '#FF9C00', monogram: 'AJ', site: 'aljazeera.com' },
  { id: 'techcrunch', name: 'TechCrunch', url: 'https://techcrunch.com/feed/', lang: 'en', topic: 'Tech', region: 'world', color: '#0A9E01', monogram: 'TC', site: 'techcrunch.com' },
  { id: 'ars', name: 'Ars Technica', url: 'https://feeds.arstechnica.com/arstechnica/index', lang: 'en', topic: 'Tech', region: 'world', color: '#FF4E00', monogram: 'Ars', site: 'arstechnica.com' },
  // Hebrew — Israel
  { id: 'ynet', name: 'ynet', url: 'https://www.ynet.co.il/Integration/StoryRss2.xml', lang: 'he', topic: 'Politics', region: 'israel', color: '#E1251B', monogram: 'y', site: 'ynet.co.il' },
  { id: 'maariv', name: 'מעריב', url: 'https://www.maariv.co.il/Rss/RssChadashot', lang: 'he', topic: 'Politics', region: 'israel', color: '#1C3F94', monogram: 'מ', site: 'maariv.co.il' },
  { id: 'srugim', name: 'סרוגים', url: 'https://www.srugim.co.il/feed', lang: 'he', topic: 'Politics', region: 'israel', color: '#2B6CB0', monogram: 'ס', site: 'srugim.co.il' },
  { id: 'geektime', name: 'Geektime', url: 'https://www.geektime.co.il/feed/', lang: 'he', topic: 'Tech', region: 'israel', color: '#6B2FBF', monogram: 'GT', site: 'geektime.co.il' },
  { id: 'globes-he', name: 'גלובס', url: 'https://www.globes.co.il/webservice/rss/rssfeeder.asmx/FeederNode?iID=2', lang: 'he', topic: 'Economy', region: 'israel', color: '#0E7C66', monogram: 'ג', site: 'globes.co.il' },
  { id: 'kan', name: 'כאן', url: 'https://www.kan.org.il/api/newsflash/v2/Newsflash', lang: 'he', topic: 'Politics', region: 'israel', color: '#C8102E', monogram: 'כאן', site: 'kan.org.il' },
  { id: 'n12', name: 'N12', url: 'https://rcs.mako.co.il/rss/31750a2610f26110VgnVCM1000005201000aRCRD.xml', lang: 'he', topic: 'Politics', region: 'israel', color: '#E4002B', monogram: 'N12', site: 'mako.co.il' },
  { id: 'walla', name: 'וואלה', url: 'https://www.walla.co.il/rss/feed/news', lang: 'he', topic: 'Politics', region: 'israel', color: '#0077C8', monogram: 'ו', site: 'walla.co.il' },
  { id: 'haaretz-he', name: 'הארץ', url: 'https://www.haaretz.co.il/srv/rss---feedly', lang: 'he', topic: 'Politics', region: 'israel', color: '#222222', monogram: 'הא', site: 'haaretz.co.il' },
  { id: 'themarker', name: 'TheMarker', url: 'https://www.themarker.com/srv/tm-all-articles', lang: 'he', topic: 'Economy', region: 'israel', color: '#007A5A', monogram: 'TM', site: 'themarker.com' },
  { id: 'davar', name: 'דבר', url: 'https://www.davar1.co.il/feed/', lang: 'he', topic: 'Politics', region: 'israel', color: '#A31F34', monogram: 'ד', site: 'davar1.co.il' },
  { id: 'kikar', name: 'כיכר השבת', url: 'https://www.kikar.co.il/feed', lang: 'he', topic: 'Politics', region: 'israel', color: '#163E7A', monogram: 'כ', site: 'kikar.co.il' },
  { id: 'israelhayom', name: 'ישראל היום', url: 'https://www.israelhayom.co.il/rss.xml', lang: 'he', topic: 'Politics', region: 'israel', color: '#0A3161', monogram: 'יה', site: 'israelhayom.co.il' },
];

export const SOURCE_MAP = new Map(SOURCES.map((s) => [s.id, s]));
export const SOURCE_COUNT = SOURCES.length;
