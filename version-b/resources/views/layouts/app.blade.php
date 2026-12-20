{{-- Layout base de la landing: head, header, contenido y footer. --}}
<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>@yield('title', 'Giunti Psychometrics · Dove la scienza incontra le persone')</title>
    <meta name="description" content="Test psicologici e percorsi di formazione per professionisti. Strumenti validati scientificamente per la valutazione clinica, scolastica e organizzativa.">
    <meta name="theme-color" content="#1b4f8a">

    {{-- SEO: canonical, Open Graph, Twitter Card y datos estructurados. --}}
    @php
        $siteName = 'Giunti Psychometrics';
        $siteDesc = 'Test psicologici e percorsi di formazione per professionisti. Strumenti validati scientificamente per la valutazione clinica, scolastica e organizzativa.';
        $ogTitle  = $siteName.' · Dove la scienza incontra le persone';
        $ogImage  = 'https://images.unsplash.com/photo-1579165466949-3180a3d056d5?auto=format&fit=crop&w=1200&h=630&q=70';
        $canonical = url('/');
        $socials = [
            'https://it.linkedin.com/company/giunti-psychometrics-italy',
            'https://www.facebook.com/GiuntiPsychometricsItaly/',
            'https://www.instagram.com/giuntipsychometrics/',
            'https://www.youtube.com/user/GiuntiOS',
        ];
        $ld = [
            '@context' => 'https://schema.org',
            '@graph' => [
                [
                    '@type' => 'Organization',
                    '@id' => $canonical.'#organization',
                    'name' => $siteName,
                    'url' => $canonical,
                    'description' => $siteDesc,
                    'logo' => url('img/giunti-logo.png'),
                    'sameAs' => $socials,
                ],
                [
                    '@type' => 'WebSite',
                    '@id' => $canonical.'#website',
                    'url' => $canonical,
                    'name' => $siteName,
                    'inLanguage' => 'it-IT',
                    'publisher' => ['@id' => $canonical.'#organization'],
                ],
            ],
        ];
    @endphp
    <link rel="canonical" href="{{ $canonical }}">
    <meta name="robots" content="index, follow">
    <meta property="og:type" content="website">
    <meta property="og:locale" content="it_IT">
    <meta property="og:url" content="{{ $canonical }}">
    <meta property="og:site_name" content="{{ $siteName }}">
    <meta property="og:title" content="{{ $ogTitle }}">
    <meta property="og:description" content="{{ $siteDesc }}">
    <meta property="og:image" content="{{ $ogImage }}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="{{ $ogTitle }}">
    <meta name="twitter:description" content="{{ $siteDesc }}">
    <meta name="twitter:image" content="{{ $ogImage }}">
    <script type="application/ld+json">{!! json_encode($ld, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) !!}</script>

    <link rel="icon" type="image/png" href="{{ asset('img/favicon.png') }}">

    {{-- Tipografía (misma pareja que la Versión A): Plus Jakarta Sans + Inter. --}}
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet">

    {{-- CSS compilado por Gulp desde Stylus. --}}
    <link rel="stylesheet" href="{{ asset('css/main.css') }}">
</head>
<body>
    {{-- Enlace de salto para accesibilidad con teclado. --}}
    <a href="#contenuto" class="skip-link">Salta al contenuto</a>

    @include('partials.header')

    <main id="contenuto">
        @yield('content')
    </main>

    @include('partials.footer')

    {{-- Carrito (drawer accesible). --}}
    <div class="cart" aria-hidden="true">
        <div class="cart__overlay js-cart-close"></div>
        <aside class="cart__panel" role="dialog" aria-modal="true" aria-label="Il tuo carrello">
            <header class="cart__header">
                <h2 class="cart__title">
                    <svg class="cart__title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M6 2 4 6v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6l-2-4H6Z"/><path d="M4 6h16M9 10a3 3 0 0 0 6 0"/>
                    </svg>
                    Il tuo carrello <span class="cart__title-count js-cart-title-count"></span>
                </h2>
                <button type="button" class="cart__close js-cart-close" aria-label="Chiudi il carrello">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
                </button>
            </header>
            <ul class="cart__items js-cart-items"></ul>
            <div class="cart__empty js-cart-empty">
                <span class="cart__empty-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M6 2 4 6v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6l-2-4H6Z"/><path d="M4 6h16M9 10a3 3 0 0 0 6 0"/>
                    </svg>
                </span>
                <div class="cart__empty-text">
                    <h3 class="cart__empty-title">Il carrello è vuoto</h3>
                    <p>Aggiungi test o corsi dal catalogo per iniziare.</p>
                </div>
                <button type="button" class="btn btn--outline js-cart-close">Esplora il catalogo</button>
            </div>
            <footer class="cart__footer js-cart-footer" hidden>
                <div class="cart__subtotal">
                    <span>Subtotale</span>
                    <span class="js-cart-subtotal">0,00 €</span>
                </div>
                <p class="cart__note">Spese di spedizione e IVA calcolate al checkout.</p>
                <button type="button" class="btn btn--primary cart__checkout">Vai al checkout</button>
                <button type="button" class="cart__clear js-cart-clear">Svuota carrello</button>
            </footer>
        </aside>
    </div>

    {{-- Botón "volver all'inizio". --}}
    <button type="button" class="back-to-top js-to-top" aria-label="Torna all'inizio della pagina" hidden>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </button>

    {{-- Bundle (jQuery + app) minificado: filtros, búsqueda, carrito, validación. --}}
    <script src="{{ asset('js/app.bundle.js') }}" defer></script>
</body>
</html>
