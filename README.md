# Vedika Astrology for WordPress

Add horoscopes, tarot, panchang, birth charts, compatibility and numerology to a WordPress site with shortcodes, blocks and widgets. The plugin connects to the [Vedika API](https://vedika.io).

- Current version: 1.0.3
- Requires WordPress 6.0 or later and PHP 7.4 or later
- Licence: GPL-2.0-or-later

## Install

Install **Vedika Astrology** from the [WordPress plugin directory](https://wordpress.org/plugins/vedika-astrology/), or search for it under **Plugins > Add New** in your WordPress admin.

The plugin works without an API key, using sample data. For live data, add your key from [vedika.io/pricing](https://vedika.io/pricing) under **Settings > Vedika API**.

## Shortcodes

| Shortcode | Shows |
|---|---|
| `[vedika_horoscope sign="aries" lang="en" period="daily"]` | Horoscope for one sign |
| `[vedika_horoscope_all]` | All 12 signs in tabs |
| `[vedika_tarot]` | Tarot card of the day |
| `[vedika_panchang lat="28.6139" lng="77.209"]` | Today's panchang |
| `[vedika_birth_chart]` | Birth chart form |
| `[vedika_compatibility]` | Compatibility form |
| `[vedika_numerology]` | Numerology form |

There are also two blocks (Horoscope and Tarot) and three widgets (Horoscope, Tarot and Panchang).

## Data sent to the API

Requests go from your WordPress server to `https://api.vedika.io`. What is sent, and when, is listed under "External services" in [readme.txt](readme.txt).

## Help

- Guide: [vedika.io/docs/sdk/wordpress-plugin](https://vedika.io/docs/sdk/wordpress-plugin)
- Email: [support@vedika.io](mailto:support@vedika.io)
- Changelog: [readme.txt](readme.txt)
