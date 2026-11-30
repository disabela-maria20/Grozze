/**
 * Feature switches, set here in the code (not in the environment).
 *
 * `NEWS_ENABLED`: the news areas of the site. `false` hides "Notícias" from
 * the menu and footer, the news sections on the home, movie and distributor
 * pages, leaves articles out of the sitemap and makes `/noticias` and the
 * article pages answer 404. The CMS keeps its news tab, so articles can be
 * written before the switch goes back to `true`.
 */
export const NEWS_ENABLED = false;
