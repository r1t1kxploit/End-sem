import { getNewsCache, getNewsCacheStale, setNewsCache } from '../utils/localStorage';

const API_KEY = import.meta.env.VITE_NEWS_API_KEY;

/**
 * Fetch news articles.
 * Detects provider based on API key prefix.
 * Priority: fresh cache → API → stale cache → error
 */
export async function fetchNews(forceRefresh = false) {
  // Check fresh cache first
  if (!forceRefresh) {
    const cached = getNewsCache();
    if (cached) return { articles: cached.articles, stale: false };
  }

  if (!API_KEY || API_KEY === 'your_news_api_key_here') {
    const stale = getNewsCacheStale();
    if (stale?.articles?.length) return { articles: stale.articles, stale: true };
    throw new Error('No valid VITE_NEWS_API_KEY set. Add it to your .env file.');
  }

  // Detect Provider
  const isNewsData = API_KEY.startsWith('pub_');
  const baseUrl = isNewsData 
    ? 'https://newsdata.io/api/1/news'
    : 'https://newsapi.org/v2/top-headlines';

  try {
    const url = isNewsData
      ? `${baseUrl}?apikey=${API_KEY}&language=en&size=10`
      : `${baseUrl}?language=en&pageSize=10&apiKey=${API_KEY}`;

    const res = await fetch(url);
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.message || `News API error: ${res.status}`);
    }

    const data = await res.json();
    let articles = [];

    if (isNewsData) {
      // Map NewsData.io format to our standard format
      articles = (data.results || []).map(item => ({
        title: item.title,
        description: item.description || item.content,
        url: item.link,
        urlToImage: item.image_url,
        publishedAt: item.pubDate,
        source: { name: item.source_id },
        author: item.creator ? item.creator.join(', ') : null
      }));
    } else {
      // Standard NewsAPI format
      articles = (data.articles || []).filter((a) => a.title !== '[Removed]');
    }

    setNewsCache(articles);
    return { articles, stale: false };
  } catch (err) {
    const stale = getNewsCacheStale();
    if (stale?.articles?.length) return { articles: stale.articles, stale: true };
    throw err;
  }
}
