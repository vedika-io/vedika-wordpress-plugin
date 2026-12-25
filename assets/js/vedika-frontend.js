/**
 * Vedika Astrology — Frontend JavaScript
 *
 * Handles tab switching, AJAX form submissions, and theme application.
 *
 * Security: All user/API content is escaped via escapeHtml() before DOM insertion.
 * The innerHTML assignments below only use pre-escaped strings built from
 * escapeHtml() calls, never raw user input.
 */
( function () {
    'use strict';

    var config = window.vedikaAstrology || {};

    // -------------------------------------------------------------------------
    // Theme
    // -------------------------------------------------------------------------

    function applyTheme() {
        if ( config.theme === 'dark' ) {
            document.querySelectorAll( '.vedika-card, .vedika-horoscope-all' ).forEach( function ( el ) {
                el.classList.add( 'vedika-theme-dark' );
            } );
        }
    }

    // -------------------------------------------------------------------------
    // Tabs (vedika_horoscope_all)
    // -------------------------------------------------------------------------

    function initTabs() {
        document.querySelectorAll( '.vedika-tabs' ).forEach( function ( tabBar ) {
            var panels = tabBar.parentElement.querySelectorAll( '.vedika-tab-panel' );

            tabBar.addEventListener( 'click', function ( e ) {
                var btn = e.target.closest( '.vedika-tab' );
                if ( ! btn ) return;

                var sign = btn.getAttribute( 'data-sign' );
                if ( ! sign ) return;

                // Update active tab.
                tabBar.querySelectorAll( '.vedika-tab' ).forEach( function ( t ) {
                    t.classList.remove( 'vedika-tab-active' );
                    t.setAttribute( 'aria-selected', 'false' );
                } );
                btn.classList.add( 'vedika-tab-active' );
                btn.setAttribute( 'aria-selected', 'true' );

                // Show matching panel.
                panels.forEach( function ( p ) {
                    if ( p.getAttribute( 'data-sign' ) === sign ) {
                        p.classList.remove( 'vedika-hidden' );
                        loadSignPanel( tabBar.parentElement, btn, p );
                    } else {
                        p.classList.add( 'vedika-hidden' );
                    }
                } );
            } );
        } );
    }

    // -------------------------------------------------------------------------
    // Lazy-loaded signs (vedika_horoscope_all)
    //
    // With a cold cache the shortcode prints only the first sign and leaves the other
    // eleven panels as "Loading...". Fetch a sign the first time its tab is opened.
    // -------------------------------------------------------------------------

    function renderHoroscopeCard( data, symbol, name ) {
        var text = firstDefined(
            typeof data.prediction === 'string' ? data.prediction : undefined,
            data.prediction && data.prediction.text,
            typeof data.horoscope === 'string' ? data.horoscope : undefined,
            typeof data.description === 'string' ? data.description : undefined,
            'Horoscope data is currently unavailable. Please try again later.'
        );
        var html = '<div class="vedika-horoscope vedika-card' + ( config.theme === 'dark' ? ' vedika-theme-dark' : '' ) + '">' +
            '<div class="vedika-horoscope-header">' +
            '<span class="vedika-sign-symbol">' + escapeHtml( symbol ) + '</span>' +
            '<h3 class="vedika-sign-name">' + escapeHtml( name ) + '</h3>' +
            ( data.date ? '<span class="vedika-date">' + escapeHtml( String( data.date ) ) + '</span>' : '' ) +
            '</div>' +
            '<div class="vedika-horoscope-body"><p class="vedika-prediction">' + escapeHtml( String( text ) ) + '</p></div>';

        var lucky = '';
        if ( data.luckyNumber ) {
            lucky += '<span class="vedika-lucky"><strong>Lucky Number:</strong> ' + escapeHtml( String( data.luckyNumber ) ) + '</span>';
        }
        if ( data.luckyColor ) {
            lucky += '<span class="vedika-lucky"><strong>Lucky Color:</strong> ' + escapeHtml( String( data.luckyColor ) ) + '</span>';
        }
        if ( lucky ) {
            html += '<div class="vedika-horoscope-footer">' + lucky + '</div>';
        }
        return html + '</div>';
    }

    function loadSignPanel( wrapper, tabButton, panel ) {
        if ( panel.getAttribute( 'data-loaded' ) === 'true' || panel.getAttribute( 'data-loading' ) === 'true' ) return;

        var sign = panel.getAttribute( 'data-sign' );
        var symbolEl = tabButton.querySelector( '.vedika-tab-symbol' );
        var labelEl = tabButton.querySelector( '.vedika-tab-label' );
        var symbol = symbolEl ? symbolEl.textContent : '';
        var name = labelEl ? labelEl.textContent : sign;

        var fd = new FormData();
        fd.append( 'sign', sign );
        fd.append( 'lang', wrapper.getAttribute( 'data-lang' ) || '' );
        fd.append( 'period', wrapper.getAttribute( 'data-period' ) || 'daily' );

        panel.setAttribute( 'data-loading', 'true' );
        postAjax( 'vedika_horoscope_sign', fd, panel, function ( data ) {
            return renderHoroscopeCard( data, symbol, name );
        }, function ( ok ) {
            panel.removeAttribute( 'data-loading' );
            if ( ok ) panel.setAttribute( 'data-loaded', 'true' );
        } );
    }

    // -------------------------------------------------------------------------
    // HTML escape — prevents XSS on all dynamic content
    // -------------------------------------------------------------------------

    function escapeHtml( str ) {
        var div = document.createElement( 'div' );
        div.appendChild( document.createTextNode( str ) );
        return div.textContent !== undefined ? div.innerHTML : str;
    }

    // -------------------------------------------------------------------------
    // Safe DOM manipulation helpers
    // -------------------------------------------------------------------------

    function setContent( element, safeHtml ) {
        // All callers build safeHtml exclusively from escapeHtml()-processed strings.
        // No raw user input ever reaches this function.
        element.textContent = '';
        var temp = document.createElement( 'div' );
        temp.innerHTML = safeHtml; // nosec: input is pre-escaped
        while ( temp.firstChild ) {
            element.appendChild( temp.firstChild );
        }
    }

    function showLoading( container ) {
        container.textContent = '';
        var wrapper = document.createElement( 'div' );
        wrapper.className = 'vedika-loading';
        var spinner = document.createElement( 'span' );
        spinner.className = 'vedika-spinner';
        wrapper.appendChild( spinner );
        wrapper.appendChild( document.createTextNode( ' Loading...' ) );
        container.appendChild( wrapper );
        container.style.display = '';
    }

    function showError( container, message ) {
        container.textContent = '';
        var wrapper = document.createElement( 'div' );
        wrapper.className = 'vedika-error';
        var p = document.createElement( 'p' );
        p.textContent = message;
        wrapper.appendChild( p );
        container.appendChild( wrapper );
        container.style.display = '';
    }

    // -------------------------------------------------------------------------
    // AJAX form handler
    // -------------------------------------------------------------------------

    function postAjax( action, formData, resultContainer, renderer, done ) {
        formData.append( 'action', action );
        formData.append( 'nonce', config.nonce || '' );

        showLoading( resultContainer );

        fetch( config.ajaxUrl || '/wp-admin/admin-ajax.php', {
            method: 'POST',
            body: formData,
            credentials: 'same-origin',
        } )
            .then( function ( res ) {
                return res.json();
            } )
            .then( function ( json ) {
                if ( json.success && json.data ) {
                    var safeHtml = renderer( json.data );
                    setContent( resultContainer, safeHtml );
                    resultContainer.style.display = '';
                    if ( done ) done( true );
                } else {
                    var msg = ( json.data && json.data.message ) || 'Something went wrong. Please try again.';
                    showError( resultContainer, msg );
                    if ( done ) done( false );
                }
            } )
            .catch( function () {
                showError( resultContainer, 'Network error. Please check your connection and try again.' );
                if ( done ) done( false );
            } );
    }

    // -------------------------------------------------------------------------
    // Form binding
    //
    // The shortcodes print one form per instance: class "vedika-<name>-form",
    // id "<uid>-form" (uid is unique per instance, e.g. "vedika-bc-1") and a result
    // box with id "<uid>-result". Bind by class so every instance works, with the
    // old fixed ids kept for custom markup.
    // -------------------------------------------------------------------------

    function resultFor( form ) {
        var byId = form.id ? document.getElementById( form.id.replace( /-form$/, '-result' ) ) : null;
        if ( byId ) return byId;
        var scope = form.parentElement;
        return scope ? scope.querySelector( '.vedika-result' ) : null;
    }

    function bindForms( name, action, renderer ) {
        var seen = [];
        var forms = document.querySelectorAll( '.vedika-' + name + '-form, #vedika-' + name + '-form' );
        Array.prototype.forEach.call( forms, function ( form ) {
            if ( seen.indexOf( form ) !== -1 ) return;
            seen.push( form );

            form.addEventListener( 'submit', function ( e ) {
                e.preventDefault();
                var result = resultFor( form );
                if ( ! result ) return;
                postAjax( action, new FormData( form ), result, renderer );
            } );
        } );
    }

    // -------------------------------------------------------------------------
    // Birth Chart form
    // -------------------------------------------------------------------------

    function initBirthChart() {
        bindForms( 'birth-chart', 'vedika_birth_chart', renderBirthChart );
    }

    function renderBirthChart( data ) {
        var html = '<h4>' + escapeHtml( 'Birth Chart' ) + '</h4>';

        if ( data.ascendant ) {
            html += '<div class="vedika-result-grid">';
            html += resultItem( 'Ascendant', data.ascendant.sign || data.ascendant );
            if ( data.moonSign ) {
                html += resultItem( 'Moon Sign', data.moonSign.sign || data.moonSign );
            }
            if ( data.sunSign ) {
                html += resultItem( 'Sun Sign', data.sunSign.sign || data.sunSign );
            }
            html += '</div>';
        }

        if ( data.planets && Array.isArray( data.planets ) ) {
            html += '<h4 style="margin-top:1rem;">' + escapeHtml( 'Planetary Positions' ) + '</h4>';
            html += '<div class="vedika-result-grid">';
            data.planets.forEach( function ( p ) {
                var label = p.name || p.planet || 'Planet';
                var deg = Number( p.degree );
                var val = ( p.sign || '' ) + ( p.degree !== undefined && isFinite( deg ) ? ' (' + deg.toFixed( 2 ) + ')' : '' );
                html += resultItem( label, val );
            } );
            html += '</div>';
        }

        return html;
    }

    // -------------------------------------------------------------------------
    // Compatibility form
    // -------------------------------------------------------------------------

    function initCompatibility() {
        bindForms( 'compatibility', 'vedika_compatibility', renderCompatibility );
    }

    function firstDefined() {
        for ( var i = 0; i < arguments.length; i++ ) {
            if ( arguments[ i ] !== undefined && arguments[ i ] !== null && arguments[ i ] !== '' ) return arguments[ i ];
        }
        return undefined;
    }

    function renderCompatibility( data ) {
        var html = '<h4>' + escapeHtml( 'Compatibility Report' ) + '</h4>';

        // Live reply: total_points, maximum_points, percentage, match_result, gunaDetails.
        // Older/other names (totalScore, total, maxScore, maxPoints, compatibility) still work.
        var score = firstDefined( data.total_points, data.totalScore, data.total );
        var max = firstDefined( data.maximum_points, data.maxScore, data.maxPoints, 36 );
        var verdict = firstDefined( data.match_result, data.compatibility );

        if ( score !== undefined ) {
            html += '<div class="vedika-result-grid">';
            html += resultItem( 'Score', score + ' / ' + max );
            if ( data.percentage !== undefined ) {
                html += resultItem( 'Match', data.percentage + '%' );
            }
            if ( verdict ) {
                html += resultItem( 'Compatibility', verdict );
            }
            html += '</div>';
        }

        if ( data.recommendation ) {
            html += '<p style="margin-top:1rem;">' + escapeHtml( data.recommendation ) + '</p>';
        }

        var rows = [];
        if ( Array.isArray( data.categories ) ) {
            data.categories.forEach( function ( c ) {
                rows.push( [ c.name || c.koot || 'Category', ( c.obtained || c.score || 0 ) + '/' + ( c.total || c.max || '-' ) ] );
            } );
        } else if ( data.gunaDetails && typeof data.gunaDetails === 'object' ) {
            Object.keys( data.gunaDetails ).forEach( function ( key ) {
                var g = data.gunaDetails[ key ] || {};
                var label = String( g.name || key ).replace( /\s*\(.*\)\s*$/, '' );
                rows.push( [ label, firstDefined( g.score, 0 ) + '/' + firstDefined( g.maxPoints, '-' ) ] );
            } );
        }
        if ( rows.length ) {
            html += '<div class="vedika-result-grid" style="margin-top:1rem;">';
            rows.forEach( function ( r ) {
                html += resultItem( r[ 0 ], r[ 1 ] );
            } );
            html += '</div>';
        }

        return html;
    }

    // -------------------------------------------------------------------------
    // Numerology form
    // -------------------------------------------------------------------------

    function initNumerology() {
        bindForms( 'numerology', 'vedika_numerology', renderNumerology );
    }

    function renderNumerology( data ) {
        var html = '<h4>' + escapeHtml( 'Numerology Report' ) + '</h4>';
        html += '<div class="vedika-result-grid">';

        // Live reply nests each number under coreNumbers: { lifePath: { number, description }, ... }.
        // Flat names (lifePathNumber, destinyNumber, soulNumber) still work.
        var core = data.coreNumbers || {};
        function num( key ) {
            return core[ key ] ? core[ key ].number : undefined;
        }
        var fields = [
            [ 'Life Path Number', firstDefined( num( 'lifePath' ), data.lifePathNumber, typeof data.lifePath === 'object' ? undefined : data.lifePath ) ],
            [ 'Birth Number', firstDefined( num( 'birthday' ), data.birthNumber ) ],
            [ 'Destiny Number', firstDefined( num( 'destiny' ), data.destinyNumber ) ],
            [ 'Personality Number', firstDefined( num( 'personality' ), data.personalityNumber ) ],
            [ 'Soul Urge Number', firstDefined( num( 'soulUrge' ), data.soulUrgeNumber, data.soulNumber ) ],
            [ 'Maturity Number', firstDefined( num( 'maturity' ), data.maturityNumber ) ],
        ];
        fields.forEach( function ( f ) {
            if ( f[ 1 ] !== undefined && f[ 1 ] !== null ) {
                html += resultItem( f[ 0 ], f[ 1 ] );
            }
        } );

        html += '</div>';

        var summaries = [];
        if ( core.lifePath && core.lifePath.description ) summaries.push( core.lifePath.description );
        if ( data.meaning && data.meaning.summary ) summaries.push( data.meaning.summary );
        if ( data.lifePath && data.lifePath.meaning && data.lifePath.meaning.summary ) summaries.push( data.lifePath.meaning.summary );
        var interp = data.interpretations && data.interpretations.lifePath;
        if ( interp && typeof interp === 'object' ) {
            var text = firstDefined( interp.summary, interp.description, interp.meaning );
            if ( typeof text === 'string' ) summaries.push( text );
        }
        summaries.forEach( function ( s ) {
            html += '<p style="margin-top:1rem;">' + escapeHtml( s ) + '</p>';
        } );

        return html;
    }

    // -------------------------------------------------------------------------
    // Shared render helpers
    // -------------------------------------------------------------------------

    function resultItem( label, value ) {
        return '<div class="vedika-result-item">' +
            '<div class="vedika-label">' + escapeHtml( String( label ) ) + '</div>' +
            '<div class="vedika-value">' + escapeHtml( String( value ) ) + '</div>' +
            '</div>';
    }

    // -------------------------------------------------------------------------
    // Init
    // -------------------------------------------------------------------------

    function init() {
        applyTheme();
        initTabs();
        initBirthChart();
        initCompatibility();
        initNumerology();
    }

    if ( document.readyState === 'loading' ) {
        document.addEventListener( 'DOMContentLoaded', init );
    } else {
        init();
    }

    // Lets the Node test (tests/test-frontend.js) call the pure helpers. Browsers have no `module`.
    if ( typeof module !== 'undefined' && module.exports ) {
        module.exports = {
            resultFor: resultFor,
            bindForms: bindForms,
            renderBirthChart: renderBirthChart,
            renderCompatibility: renderCompatibility,
            renderNumerology: renderNumerology,
            renderHoroscopeCard: renderHoroscopeCard,
            loadSignPanel: loadSignPanel,
        };
    }
} )();
