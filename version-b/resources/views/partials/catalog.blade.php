{{-- Catálogo: filtros por categoría, conteo y grilla de productos. --}}
<section id="catalogo" class="catalog">
    <div class="container">
        <div class="catalog__head">
            <span class="eyebrow">
                <span class="eyebrow__index">02</span>
                <span class="eyebrow__rule"></span> Catalogo
            </span>
            <h2 class="section__title">Test e percorsi di formazione</h2>
            <p class="section__text">
                Filtra per area di interesse o cerca per nome. Ogni strumento è
                selezionato per la pratica professionale.
            </p>

            <div class="filters js-filters" role="group" aria-label="Filtra per categoria">
                <button type="button" class="filter filter--active" data-filter="tutti" aria-pressed="true">
                    Tutti <span class="filter__count">{{ count($products) }}</span>
                </button>
                @foreach($categories as $cat)
                    @php $n = count(array_filter($products, fn ($p) => $p['categoryId'] === $cat['id'])); @endphp
                    <button type="button" class="filter" data-filter="{{ $cat['id'] }}" aria-pressed="false">
                        {{ $cat['label'] }} <span class="filter__count">{{ $n }}</span>
                    </button>
                @endforeach
            </div>

            <div class="catalog__toolbar">
                <p class="catalog__count" aria-live="polite">
                    <span class="js-result-count">{{ count($products) }}</span> risultati
                </p>
                <div class="sort">
                    <svg class="sort__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                         stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="m21 16-4 4-4-4"/><path d="M17 20V4"/><path d="m3 8 4-4 4 4"/><path d="M7 4v16"/>
                    </svg>
                    <label for="js-sort" class="sr-only">Ordina per</label>
                    <select id="js-sort" class="sort__select js-sort">
                        <option value="rilevanza">Rilevanza</option>
                        <option value="prezzo-asc">Prezzo crescente</option>
                        <option value="prezzo-desc">Prezzo decrescente</option>
                    </select>
                    <svg class="sort__chevron" viewBox="0 0 16 16" fill="none" stroke="currentColor"
                         stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="m4 6 4 4 4-4"/>
                    </svg>
                </div>
            </div>
        </div>

        <ul class="grid js-grid">
            @foreach($products as $product)
                @include('partials.product-card', ['product' => $product])
            @endforeach
        </ul>

        <div class="empty-state js-empty" hidden>
            <h3 class="empty-state__title">Nessun risultato</h3>
            <p class="empty-state__text">
                Non abbiamo trovato strumenti per questa ricerca. Prova con un altro
                termine o reimposta i filtri.
            </p>
            <button type="button" class="btn btn--outline js-reset">Reimposta i filtri</button>
        </div>
    </div>
</section>
