<?php
/**
 * Removes the saved API key and settings when the plugin is deleted.
 *
 * @package Vedika_Astrology
 */

if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
    exit;
}

foreach ( array( 'vedika_api_key', 'vedika_default_language', 'vedika_cache_duration', 'vedika_theme', 'vedika_show_public_credits' ) as $vedika_option ) {
    delete_option( $vedika_option );
}
$vedika_like = $GLOBALS['wpdb']->esc_like( 'vedika_calls_' ) . '%';
$GLOBALS['wpdb']->query( $GLOBALS['wpdb']->prepare( "DELETE FROM {$GLOBALS['wpdb']->options} WHERE option_name LIKE %s", $vedika_like ) );
