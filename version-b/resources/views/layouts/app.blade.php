{{-- Layout base de la landing: head, header, contenido y footer. --}}
<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>@yield('title', 'Giunti Psychometrics · Dove la scienza incontra le persone')</title>
    <meta name="description" content="Test psicologici e percorsi di formazione per professionisti. Strumenti validati scientificamente per la valutazione clinica, scolastica e organizzativa.">
    <meta name="theme-color" content="#1b4f8a">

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
                <h2 class="cart__title">Il tuo carrello <span class="js-cart-title-count"></span></h2>
                <button type="button" class="cart__close js-cart-close" aria-label="Chiudi il carrello">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
                </button>
            </header>
            <ul class="cart__items js-cart-items"></ul>
            <div class="cart__empty js-cart-empty">Il carrello è vuoto. Aggiungi test o corsi dal catalogo.</div>
            <footer class="cart__footer js-cart-footer" hidden>
                <div class="cart__subtotal">
                    <span>Subtotale</span>
                    <span class="js-cart-subtotal">0,00 €</span>
                </div>
                <button type="button" class="btn btn--primary cart__checkout">Vai al checkout</button>
                <button type="button" class="cart__clear js-cart-clear">Svuota carrello</button>
            </footer>
        </aside>
    </div>

    {{-- Botón "volver all'inizio". --}}
    <button type="button" class="back-to-top js-to-top" aria-label="Torna all'inizio della pagina" hidden>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </button>

    {{-- jQuery + script de la app (filtros, búsqueda, carrito, validación). --}}
    <script src="{{ asset('js/jquery.min.js') }}"></script>
    <script src="{{ asset('js/app.js') }}"></script>
</body>
</html>
