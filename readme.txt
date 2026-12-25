=== Vedika Astrology ===
Contributors: vedikaintelligence
Donate link: https://vedika.io
Tags: astrology, horoscope, tarot, numerology, panchang
Requires at least: 6.0
Tested up to: 7.2
Stable tag: 1.0.3
Requires PHP: 7.4
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Add astrology, tarot, numerology, horoscope, panchang, and birth chart features to your WordPress site. Connects to the Vedika API.

== Description ==

**Vedika Astrology** adds astrology features to your WordPress site using shortcodes, widgets, and blocks.

Drop in a shortcode or Gutenberg block and immediately offer your visitors:

* **Daily, Weekly, and Monthly Horoscopes** for all 12 zodiac signs
* **Tarot Card of the Day** with keywords, meaning, and element
* **Panchang** (Hindu calendar) with tithi, nakshatra, yoga, karana, sunrise/sunset, and festivals
* **Birth Chart Calculator** with planetary positions, ascendant, and house details
* **Compatibility Checker** (Ashtakoot / Kundli Matching) with category-level scoring
* **Numerology Calculator** for life path, destiny, personality, and soul urge numbers

= Works Without an API Key =

The plugin works out of the box using free sandbox endpoints with sample data. No sign-up required. When you are ready for live data, enter your API key from [vedika.io](https://vedika.io/pricing) and the plugin automatically switches to production endpoints.

= Features =

* **7 shortcodes** for embedding content anywhere
* **2 Gutenberg blocks** (Horoscope, Tarot) with visual editor previews
* **3 sidebar widgets** (Horoscope, Tarot, Panchang)
* **15 languages** including Hindi, Tamil, Telugu, Kannada, Malayalam, and more
* **Smart caching** via WordPress transients (configurable from 15 min to 24 hours)
* **Light and dark themes** that respect your site design
* **Responsive design** works on all screen sizes
* **Clean HTML output** with vedika- prefixed CSS classes that do not conflict with your theme
* **Settings page** under Settings > Vedika API for easy configuration
* **Optional public credits** are off by default, including on existing installations. Enable them explicitly under Settings > Vedika API > Public credits; all features work with credits off.

= Shortcodes =

* `[vedika_horoscope sign="aries" lang="en" period="daily"]` -- Daily horoscope for a sign
* `[vedika_horoscope_all]` -- All 12 signs in a tabbed view
* `[vedika_tarot]` -- Tarot card of the day
* `[vedika_panchang date="" lat="28.6139" lng="77.209"]` -- Today's panchang
* `[vedika_birth_chart]` -- Interactive birth chart calculator form
* `[vedika_compatibility]` -- Compatibility checker form
* `[vedika_numerology]` -- Numerology calculator form

= About Vedika AI =

Vedika Intelligence provides API operations for Vedic, Western, and KP astrology. Configure your API key in Settings > Vedika API, or start with the documented sandbox sample data.

Learn more at [vedika.io](https://vedika.io).

== External services ==

This plugin connects to one external service: the Vedika API, operated by Vedika Intelligence, at https://api.vedika.io. Requests are made from your WordPress server, not from the visitor's browser. The service is needed to produce the astrology content the plugin shows.

= What is sent, and when =

* Horoscope and tarot widgets: the zodiac sign, period (daily, weekly or monthly) and language, each time a widget is shown and the cached copy has expired.
* Panchang: the date and the latitude and longitude of the location you configure or set in the shortcode.
* Birth chart form: the birth date and time, latitude, longitude and timezone that a visitor enters, when they submit the form.
* Compatibility form: the birth details and names of the two people that a visitor enters, when they submit the form.
* Numerology form: the name and birth date that a visitor enters, when they submit the form.
* If you save a Vedika API key under Settings > Vedika API, the key is sent as an Authorization header with each request, and once when you save it so the plugin can check it. The key is stored in your WordPress options and is never printed into the page.
* Without a key, requests go to the keyless sandbox at https://api.vedika.io/sandbox and return sample data.

Requests also carry the plugin name and version in the User-Agent header. The plugin sends no other data about your site or its users, and it loads no scripts from Vedika.

= Terms and privacy =

This service is provided by Vedika Intelligence:

* Terms of Service: https://vedika.io/terms
* Privacy Policy: https://vedika.io/privacy

== Installation ==

1. Upload the `vedika-astrology` folder to the `/wp-content/plugins/` directory.
2. Activate the plugin through the 'Plugins' menu in WordPress.
3. (Optional) Go to Settings > Vedika API to enter your API key.
4. Add shortcodes or blocks to your posts and pages.

= Minimum Requirements =

* WordPress 6.0 or later
* PHP 7.4 or later

== Frequently Asked Questions ==

= Do I need an API key? =

No. The plugin works without a key using sandbox endpoints that return sample data. This is great for testing and development. For live data, get an API key at [vedika.io/pricing](https://vedika.io/pricing).

= What plans are available? =

See [vedika.io/pricing](https://vedika.io/pricing) for current plans and API usage charges. Sandbox sample data is intended for integration testing, not live calculations.

= Does the plugin slow down my site? =

No. API responses are cached using WordPress transients. You can configure the cache duration from 15 minutes to 24 hours. Cached content loads instantly without any API calls.

= Can I style the output? =

Yes. All HTML output uses `.vedika-` prefixed CSS classes. You can override styles in your theme. The plugin also supports light and dark themes from Settings > Vedika API.

= What languages are supported? =

15 languages: English, Hindi, Tamil, Telugu, Kannada, Malayalam, Marathi, Gujarati, Bengali, Punjabi, Odia, Assamese, Urdu, Nepali, and Sanskrit. Set the default in Settings or override per shortcode with the `lang` attribute.

= Is this compatible with my theme? =

Yes. The plugin uses clean, prefixed CSS with no !important overrides. It is designed to work with any properly coded WordPress theme.

== Screenshots ==

1. Daily horoscope with sign selector
2. All 12 signs with tabbed navigation
3. Tarot card of the day
4. Panchang display
5. Birth chart calculator form
6. Settings page

== Changelog ==

= 1.0.3 =
* Show API usage on the settings page again (queries in the last 30 days and wallet balance).
* Read current API responses for tarot and panchang.
* Connect the birth chart, compatibility and numerology forms to their buttons and display the returned results.
* Load each sign when a visitor selects its horoscope tab, and show only the selected sign.
* Let a visitor open all twelve signs within a minute.
* Show the numerology numbers the API returns.
* Security update.
* With an API key, the plugin makes at most 1,000 API requests a day (change it with the `vedika_daily_request_limit` filter).

= 1.0.2 =
* Public "Powered by Vedika AI" credits now require an explicit administrator opt-in and default to hidden on new and existing installations.
* The same consent setting applies to shortcodes, Gutenberg blocks, and sidebar widgets. It can be turned off again without disabling any feature.
* Escape values and theme wrappers at output while preserving interactive forms.
* Use WordPress automatic loading of directory language packs.

= 1.0.1 =
* The API key is now sent as an Authorization: Bearer header instead of x-api-key.

= 1.0.0 =
* Initial release
* 7 shortcodes: horoscope, horoscope_all, tarot, panchang, birth_chart, compatibility, numerology
* 2 Gutenberg blocks: Horoscope, Tarot
* 3 sidebar widgets: Horoscope, Tarot, Panchang
* Admin settings page with API key validation
* Light and dark theme support
* WordPress transient caching
* 15-language support
* Sandbox fallback (no API key required)

== Upgrade Notice ==

= 1.0.3 =
Security update. Also displays results correctly with current Vedika API responses.

= 1.0.0 =
Initial release. Install and start adding astrology features to your site.
