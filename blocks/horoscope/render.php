<?php
/**
 * Server-side render for the Vedika Horoscope block.
 *
 * @package Vedika_Astrology
 *
 * @var array    $attributes Block attributes.
 * @var string   $content    Block inner content (empty for dynamic blocks).
 * @var WP_Block $block      Block instance.
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

$vedika_sign   = isset( $attributes['sign'] )   ? sanitize_text_field( $attributes['sign'] )   : 'aries';
$vedika_period = isset( $attributes['period'] ) ? sanitize_text_field( $attributes['period'] ) : 'daily';
$vedika_lang   = isset( $attributes['lang'] )   ? sanitize_text_field( $attributes['lang'] )   : '';

echo do_shortcode(
    sprintf(
        '[vedika_horoscope sign="%s" period="%s" lang="%s"]',
        esc_attr( $vedika_sign ),
        esc_attr( $vedika_period ),
        esc_attr( $vedika_lang )
    )
);
