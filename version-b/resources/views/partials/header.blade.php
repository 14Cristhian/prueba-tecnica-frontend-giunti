{{-- Cabecera: barra utilitaria, logo, navegación, buscador, carrito, Accedi y menú móvil. --}}
<header class="site-header">
    <div class="utility-bar">
        <div class="container utility-bar__inner">
            <p class="utility-bar__msg">Spedizione gratuita su tutti gli ordini online</p>
            <ul class="utility-bar__links">
                <li><a href="#risorse">Corporate</a></li>
                <li><a href="#contatti">Aiuto</a></li>
                <li><a href="#">Accesso alla piattaforma</a></li>
            </ul>
        </div>
    </div>

    <div class="site-header__main">
        <div class="container site-header__inner">
            <a href="#top" class="logo" aria-label="Giunti Psychometrics — home">
                <img src="{{ asset('img/giunti-logo.png') }}" alt="Giunti Psychometrics" class="logo__img" width="974" height="300">
            </a>

            <nav class="nav" aria-label="Navigazione principale">
                <ul class="nav__list">
                    <li><a class="nav__link" href="#catalogo">Test</a></li>
                    <li><a class="nav__link" href="#catalogo">Formazione</a></li>
                    <li><a class="nav__link" href="#risorse">Risorse</a></li>
                    <li><a class="nav__link" href="#contatti">Contatti</a></li>
                </ul>
            </nav>

            <div class="search search--desktop">
                <svg class="search__icon" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/>
                    <path d="m20 20-3.5-3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
                <label for="js-search-desktop" class="sr-only">Cerca nel catalogo</label>
                <input type="search" id="js-search-desktop" class="search__input js-search"
                       placeholder="Cerca test o corsi…" autocomplete="off">
            </div>

            <div class="header-actions">
                <button type="button" class="cart-btn js-cart-open" aria-label="Apri il carrello">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M6 2 4 6v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6l-2-4H6Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
                        <path d="M4 6h16M9 10a3 3 0 0 0 6 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
                    </svg>
                    <span class="cart-btn__count js-cart-count" hidden>0</span>
                </button>

                <a href="#" class="btn btn--primary site-header__cta">Accedi</a>

                <button type="button" class="hamburger js-menu-toggle" aria-label="Apri il menu"
                        aria-expanded="false" aria-controls="mobile-menu">
                    <svg class="hamburger__icon hamburger__icon--menu" viewBox="0 0 24 24" fill="none"
                         stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                        <path d="M4 6h16M4 12h16M4 18h16"/>
                    </svg>
                    <svg class="hamburger__icon hamburger__icon--close" viewBox="0 0 24 24" fill="none"
                         stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                        <path d="M6 6l12 12M18 6 6 18"/>
                    </svg>
                </button>
            </div>
        </div>
    </div>

    {{-- Panel móvil (buscador + navegación + Accedi), igual que la Versión A. --}}
    <div class="mobile-menu js-mobile-menu" id="mobile-menu" hidden>
        <div class="container mobile-menu__inner">
            <div class="search">
                <svg class="search__icon" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/>
                    <path d="m20 20-3.5-3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
                <label for="js-search-mobile" class="sr-only">Cerca nel catalogo</label>
                <input type="search" id="js-search-mobile" class="search__input js-search"
                       placeholder="Cerca test o corsi…" autocomplete="off">
            </div>
            <nav aria-label="Navigazione principale (mobile)">
                <ul class="mobile-menu__list">
                    <li><a href="#catalogo">Test</a></li>
                    <li><a href="#catalogo">Formazione</a></li>
                    <li><a href="#risorse">Risorse</a></li>
                    <li><a href="#contatti">Contatti</a></li>
                </ul>
            </nav>
            <a href="#" class="btn btn--primary btn--lg">Accedi</a>
        </div>
    </div>
</header>
