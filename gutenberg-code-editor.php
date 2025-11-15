<?php
/**
 * Plugin Name: Gutenberg Code Editor 2
 * Plugin URI: https://github.com/yourusername/gutenberg-code-editor
 * Description: A code editor block for the WordPress Gutenberg editor
 * Version: 1.0.0
 * Author: Your Name
 * Author URI: https://yourwebsite.com
 * License: GPL v2 or later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain: gutenberg-code-editor
 *
 * @package GutenbergCodeEditor
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

/**
 * Register and enqueue block editor assets
 */
function gutenberg_code_editor_enqueue_block_editor_assets() {
	$asset_file = include( plugin_dir_path( __FILE__ ) . 'build/index.asset.php' );

	wp_enqueue_script(
		'gutenberg-code-editor',
		plugins_url( 'build/index.js', __FILE__ ),
		$asset_file['dependencies'],
		$asset_file['version']
	);

	wp_enqueue_style(
		'gutenberg-code-editor',
		plugins_url( 'build/index.css', __FILE__ ),
		array(),
		$asset_file['version']
	);
}
add_action( 'enqueue_block_editor_assets', 'gutenberg_code_editor_enqueue_block_editor_assets' );

