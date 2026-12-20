{{-- Sección "Perché Giunti": intro editorial + pilares de valor. --}}
@php
    $features = [
        ['title' => 'Validità scientifica',   'desc' => 'Strumenti con standard psicometrici solidi, taratura aggiornata e documentazione completa.'],
        ['title' => 'Formazione accreditata', 'desc' => 'Corsi e workshop con docenti esperti per aggiornare la tua pratica professionale.'],
        ['title' => 'Supporto dedicato',      'desc' => 'Un team specializzato ti affianca nella scelta e nell\'uso corretto degli strumenti.'],
        ['title' => 'Risultati affidabili',   'desc' => 'Scoring chiaro e report interpretativi che facilitano la restituzione al paziente.'],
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
                    <span class="feature__index">{{ str_pad($i + 1, 2, '0', STR_PAD_LEFT) }}</span>
                    <h3 class="feature__title">{{ $feature['title'] }}</h3>
                    <p class="feature__desc">{{ $feature['desc'] }}</p>
                </li>
            @endforeach
        </ul>
    </div>
</section>
