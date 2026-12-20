{{-- Sección "Perché Giunti": intro editorial + pilares de valor (idéntica a la Versión A). --}}
@php
    $features = [
        [
            'title' => 'Validità scientifica',
            'desc'  => 'Strumenti con standard psicometrici solidi, taratura aggiornata e documentazione completa.',
            'icon'  => '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
        ],
        [
            'title' => 'Formazione accreditata',
            'desc'  => 'Corsi e workshop con docenti esperti per aggiornare la tua pratica professionale.',
            'icon'  => '<path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c3 2.5 9 2.5 12 0v-5"/><path d="M22 10v6"/>',
        ],
        [
            'title' => 'Supporto dedicato',
            'desc'  => 'Un team specializzato ti affianca nella scelta e nell\'uso corretto degli strumenti.',
            'icon'  => '<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><path d="M21 16a2 2 0 0 1-2 2h-1a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h3Z"/><path d="M3 16a2 2 0 0 0 2 2h1a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1H3Z"/>',
        ],
        [
            'title' => 'Risultati affidabili',
            'desc'  => 'Scoring chiaro e report interpretativi che facilitano la restituzione al paziente.',
            'icon'  => '<path d="M16 7h6v6"/><path d="m22 7-8.5 8.5-5-5L2 17"/>',
        ],
    ];
@endphp
<section id="risorse" class="features">
    <div class="container features__grid">
        <div class="features__intro">
            <span class="eyebrow">
                <span class="eyebrow__index">01</span>
                <span class="eyebrow__rule"></span> Perché Giunti
            </span>
            <h2 class="section__title">Oltre 75 anni al servizio di chi lavora con le persone</h2>
            <p class="section__text">
                Un patrimonio di ricerca psicometrica messo a disposizione della
                pratica clinica, scolastica e organizzativa.
            </p>
            <ul class="credentials">
                <li>Oltre 75 anni di ricerca nella valutazione psicologica</li>
                <li>Quotata su Euronext Growth Milan</li>
                <li>Presente in Europa e America Latina</li>
            </ul>
        </div>

        <ul class="features__list">
            @foreach($features as $i => $feature)
                <li class="feature">
                    <span class="feature__rule" aria-hidden="true"></span>
                    <div class="feature__head">
                        <span class="feature__icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                 stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                                {!! $feature['icon'] !!}
                            </svg>
                        </span>
                        <span class="feature__index">{{ str_pad($i + 1, 2, '0', STR_PAD_LEFT) }}</span>
                    </div>
                    <h3 class="feature__title">{{ $feature['title'] }}</h3>
                    <p class="feature__desc">{{ $feature['desc'] }}</p>
                </li>
            @endforeach
        </ul>
    </div>
</section>
