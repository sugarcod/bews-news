import type { SourceInfo } from '../shared/types.ts';

export const SOURCES: SourceInfo[] = [
  // English — Israel
  { id: 'toi', name: 'Times of Israel', url: 'https://www.timesofisrael.com/feed/', lang: 'en', topic: 'Politics', region: 'israel', color: '#1F4E8C', monogram: 'TI', site: 'timesofisrael.com' },
  { id: 'ynetnews', name: 'Ynetnews', url: 'https://www.ynet.co.il/Integration/StoryRss3082.xml', lang: 'en', topic: 'Politics', region: 'israel', color: '#D7261E', monogram: 'yn', site: 'ynetnews.com' },
  { id: 'jpost', name: 'Jerusalem Post', url: 'https://www.jpost.com/rss/rssfeedsfrontpage.aspx', lang: 'en', topic: 'Politics', region: 'israel', color: '#13294B', monogram: 'JP', site: 'jpost.com' },
  { id: 'globes-en', name: 'Globes', url: 'https://en.globes.co.il/WebService/Rss/RssFeeder.asmx/FeederNode?iID=1725', lang: 'en', topic: 'Economy', region: 'israel', color: '#0E7C66', monogram: 'G', site: 'en.globes.co.il' },
  { id: 'haaretz-en', name: 'Haaretz', url: 'https://www.haaretz.com/srv/haaretz-latest-headlines', lang: 'en', topic: 'Politics', region: 'israel', color: '#111111', monogram: 'HZ', site: 'haaretz.com' },
  { id: 'jns', name: 'JNS', url: 'https://www.jns.org/feed/', lang: 'en', topic: 'Politics', region: 'israel', color: '#1B4F72', monogram: 'JNS', site: 'jns.org' },
  { id: 'almonitor', name: 'Al-Monitor', url: 'https://www.al-monitor.com/rss', lang: 'en', topic: 'Politics', region: 'israel', color: '#8A6A2F', monogram: 'AM', site: 'al-monitor.com' },
  // English — world / business / tech / health
  { id: 'bbc-world', name: 'BBC World', url: 'https://feeds.bbci.co.uk/news/world/rss.xml', lang: 'en', topic: 'World', region: 'world', color: '#B80000', monogram: 'BBC', site: 'bbc.com' },
  { id: 'bbc-business', name: 'BBC Business', url: 'https://feeds.bbci.co.uk/news/business/rss.xml', lang: 'en', topic: 'Economy', region: 'world', color: '#8C1D18', monogram: 'BBC', site: 'bbc.com' },
  { id: 'bbc-health', name: 'BBC Health', url: 'https://feeds.bbci.co.uk/news/health/rss.xml', lang: 'en', topic: 'Health', region: 'world', color: '#9B1D4A', monogram: 'BBC', site: 'bbc.com' },
  { id: 'guardian-world', name: 'The Guardian', url: 'https://www.theguardian.com/world/rss', lang: 'en', topic: 'World', region: 'world', color: '#052962', monogram: 'G', site: 'theguardian.com' },
  { id: 'aljazeera', name: 'Al Jazeera', url: 'https://www.aljazeera.com/xml/rss/all.xml', lang: 'en', topic: 'World', region: 'world', color: '#FF9C00', monogram: 'AJ', site: 'aljazeera.com' },
  { id: 'dw-en', name: 'DW', url: 'https://rss.dw.com/xml/rss-en-world', lang: 'en', topic: 'World', region: 'world', color: '#1A1A1A', monogram: 'DW', site: 'dw.com' },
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
  { id: 'ynet-health', name: 'ynet בריאות', url: 'https://www.ynet.co.il/Integration/StoryRss1208.xml', lang: 'he', topic: 'Health', region: 'israel', color: '#C43B5A', monogram: 'y+', site: 'ynet.co.il' },
  { id: 'kikar', name: 'כיכר השבת', url: 'https://www.kikar.co.il/feed', lang: 'he', topic: 'Politics', region: 'israel', color: '#163E7A', monogram: 'כ', site: 'kikar.co.il' },
  { id: 'israelhayom', name: 'ישראל היום', url: 'https://www.israelhayom.co.il/rss.xml', lang: 'he', topic: 'Politics', region: 'israel', color: '#0A3161', monogram: 'יה', site: 'israelhayom.co.il' },
  // English — ideas, science, nature, books, food, lifestyle, media
  { id: 'aeon', name: 'Aeon', url: 'https://aeon.co/feed.rss', lang: 'en', topic: 'Philosophy', region: 'world', color: '#1C1C1C', monogram: 'Ae', site: 'aeon.co' },
  { id: 'psyche', name: 'Psyche', url: 'https://psyche.co/feed.rss', lang: 'en', topic: 'Lifestyle', region: 'world', color: '#5B4A3A', monogram: 'Ps', site: 'psyche.co' },
  { id: 'bigthink', name: 'Big Think', url: 'https://bigthink.com/feed/', lang: 'en', topic: 'Science', region: 'world', color: '#0B3D4A', monogram: 'BT', site: 'bigthink.com' },
  { id: 'bbc-science', name: 'BBC Science', url: 'https://feeds.bbci.co.uk/news/science_and_environment/rss.xml', lang: 'en', topic: 'Science', region: 'world', color: '#006658', monogram: 'BBC', site: 'bbc.com' },
  { id: 'mongabay', name: 'Mongabay', url: 'https://news.mongabay.com/feed/', lang: 'en', topic: 'Nature', region: 'world', color: '#2E7D32', monogram: 'Mb', site: 'mongabay.com' },
  { id: 'marginalian', name: 'The Marginalian', url: 'https://feeds.feedburner.com/brainpickings/rss', lang: 'en', topic: 'Books', region: 'world', color: '#6B3A2A', monogram: 'Mg', site: 'themarginalian.org' },
  { id: 'nieman', name: 'Nieman Lab', url: 'https://www.niemanlab.org/feed/', lang: 'en', topic: 'Media', region: 'world', color: '#A31F34', monogram: 'NL', site: 'niemanlab.org' },
  { id: 'atlas', name: 'Atlas Obscura', url: 'https://www.atlasobscura.com/feeds/latest', lang: 'en', topic: 'Lifestyle', region: 'world', color: '#3E2F1C', monogram: 'AO', site: 'atlasobscura.com' },
  { id: 'guardian-food', name: 'Guardian Food', url: 'https://www.theguardian.com/food/rss', lang: 'en', topic: 'Food', region: 'world', color: '#1A4731', monogram: 'G', site: 'theguardian.com' },
  // Hebrew — culture, food, books, science, nature, lifestyle, media, ideas
  { id: 'ynet-culture', name: 'ynet תרבות', url: 'https://www.ynet.co.il/Integration/StoryRss538.xml', lang: 'he', topic: 'Culture', region: 'israel', color: '#B42318', monogram: 'yT', site: 'ynet.co.il' },
  { id: 'ynet-pnai', name: 'ynet פנאי', url: 'https://www.ynet.co.il/Integration/StoryRss598.xml', lang: 'he', topic: 'Lifestyle', region: 'israel', color: '#C45C2A', monogram: 'yP', site: 'ynet.co.il' },
  { id: 'walla-food', name: 'וואלה אוכל', url: 'https://rss.walla.co.il/feed/9?type=main', lang: 'he', topic: 'Food', region: 'israel', color: '#E87722', monogram: 'וא', site: 'walla.co.il' },
  { id: 'haaretz-culture', name: 'הארץ תרבות', url: 'https://www.haaretz.co.il/srv/htz---culture---rss', lang: 'he', topic: 'Culture', region: 'israel', color: '#333333', monogram: 'הת', site: 'haaretz.co.il' },
  { id: 'haaretz-books', name: 'הארץ ספרים', url: 'https://www.haaretz.co.il/srv/%D7%A1%D7%A4%D7%A8%D7%99%D7%9D--%D7%94%D7%90%D7%A8%D7%A5-rss', lang: 'he', topic: 'Books', region: 'israel', color: '#5A3A28', monogram: 'הס', site: 'haaretz.co.il' },
  { id: 'haaretz-science', name: 'הארץ מדע', url: 'https://www.haaretz.co.il/srv/%D7%9E%D7%93%D7%A2--%D7%94%D7%90%D7%A8%D7%A5-rss', lang: 'he', topic: 'Science', region: 'israel', color: '#1F4E5A', monogram: 'המ', site: 'haaretz.co.il' },
  { id: 'the7eye', name: 'העין השביעית', url: 'https://www.the7eye.org.il/feed/', lang: 'he', topic: 'Media', region: 'israel', color: '#7A1F2B', monogram: 'ע7', site: 'the7eye.org.il' },
  { id: 'alaxon', name: 'אלכסון', url: 'https://feeds.feedburner.com/AlaxonAll', lang: 'he', topic: 'Philosophy', region: 'israel', color: '#2A2A2A', monogram: 'אל', site: 'alaxon.co.il' },
  { id: 'zavit', name: 'זווית', url: 'https://www.zavit.org.il/feed/', lang: 'he', topic: 'Nature', region: 'israel', color: '#2F6B3A', monogram: 'ז', site: 'zavit.org.il' },
];

export const SOURCE_MAP = new Map(SOURCES.map((s) => [s.id, s]));
export const SOURCE_COUNT = SOURCES.length;
