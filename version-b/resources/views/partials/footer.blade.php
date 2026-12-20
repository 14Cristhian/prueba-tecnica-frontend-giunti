{{-- Pie de página: marca, navegación, redes y copyright. --}}
@php
    $columns = [
        'Catalogo' => ['Test clinici', 'Età evolutiva', 'Lavoro e HR', 'Formazione'],
        'Azienda'  => ['Chi siamo', 'Ricerca scientifica', 'Lavora con noi', 'Stampa'],
        'Supporto' => ['Centro assistenza', 'Qualifiche professionali', 'Spedizioni e resi', 'Contatti'],
    ];
    $socials = [
        'LinkedIn'  => 'https://it.linkedin.com/company/giunti-psychometrics-italy',
        'Facebook'  => 'https://www.facebook.com/GiuntiPsychometricsItaly/',
        'Instagram' => 'https://www.instagram.com/giuntipsychometrics/',
        'YouTube'   => 'https://www.youtube.com/user/GiuntiOS',
    ];
@endphp
<footer class="site-footer">
    <div class="container site-footer__grid">
        <div class="site-footer__brand">
            <img src="{{ asset('img/giunti-logo.png') }}" alt="Giunti Psychometrics"
                 class="site-footer__logo" width="974" height="300" loading="lazy">
            <p class="site-footer__desc">
                Test psicologici e percorsi di formazione per professionisti.
                Strumenti validati scientificamente per la valutazione clinica,
                scolastica e organizzativa.
            </p>
            <ul class="socials">
                @foreach($socials as $label => $href)
                    <li>
                        <a href="{{ $href }}" target="_blank" rel="noopener noreferrer"
                           aria-label="{{ $label }} (si apre in una nuova scheda)">{{ $label }}</a>
                    </li>
                @endforeach
            </ul>
        </div>

        <nav class="site-footer__nav" aria-label="Navigazione footer">
            @foreach($columns as $title => $links)
                <div class="footer-col">
                    <h3 class="footer-col__title">{{ $title }}</h3>
                    <ul>
                        @foreach($links as $link)
                            <li><a href="#catalogo">{{ $link }}</a></li>
                        @endforeach
                    </ul>
                </div>
            @endforeach
        </nav>
    </div>

    <div class="container site-footer__bottom">
        <p>© {{ date('Y') }} Giunti Psychometrics. Tutti i diritti riservati.</p>
        <ul class="legal">
            <li><a href="#">Privacy</a></li>
            <li><a href="#">Cookie</a></li>
            <li><a href="#">Termini</a></li>
        </ul>
    </div>
</footer>
