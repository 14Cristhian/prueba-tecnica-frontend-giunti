{{-- Card de producto. `data-category` y `data-name` los usa jQuery para filtrar. --}}
@php
    use App\Data\Catalog;
    $formats  = Catalog::formats();
    $fmt      = $formats[$product['format']];
    $discount = Catalog::discountPercent($product['price']);
    $isTest   = $product['kind'] === 'test';
    $search   = mb_strtolower($product['name'] . ' ' . $product['author']);
@endphp
<li class="card js-card"
    data-category="{{ $product['categoryId'] }}"
    data-name="{{ $search }}"
    data-price="{{ $product['price']['final'] }}"
    data-featured="{{ !empty($product['featured']) ? 1 : 0 }}">
    <div class="card__media">
        <img class="card__img" src="{{ $product['image']['src'] }}"
             alt="{{ $product['image']['alt'] }}" loading="lazy">
        <span class="badge">
            <span class="badge__dot" style="background: {{ $fmt['dot'] }}"></span>
            {{ $fmt['label'] }}
        </span>
        @if($discount > 0)
            <span class="badge badge--discount">−{{ $discount }}%</span>
        @endif
    </div>

    <div class="card__body">
        <p class="card__kind">
            {{ $isTest ? 'Test' : 'Corso di formazione' }}
            @if(!empty($product['featured']))
                <span class="card__featured">★ In evidenza</span>
            @endif
        </p>

        <h3 class="card__title">
            <a href="#{{ $product['id'] }}">{{ $product['name'] }}</a>
        </h3>

        <p class="card__summary">{{ $product['summary'] }}</p>

        <dl class="card__meta">
            <div class="card__meta-row">
                <dt class="sr-only">{{ $isTest ? 'Autore' : 'Docente' }}</dt>
                <dd>{{ $product['author'] }}</dd>
            </div>
            <div class="card__meta-row">
                <dt class="sr-only">{{ $isTest ? "Fascia d'età" : 'Data di inizio' }}</dt>
                <dd>
                    {{ $isTest
                        ? $product['ageRange']
                        : 'Inizio ' . Catalog::formatDate($product['startDate']) }}
                </dd>
            </div>
        </dl>

        <div class="card__footer">
            <div class="price">
                @if($discount > 0)
                    <span class="price__original">{{ Catalog::formatPrice($product['price']['original']) }}</span>
                @endif
                <span class="price__final">{{ Catalog::formatPrice($product['price']['final']) }}</span>
            </div>
            <button type="button" class="btn btn--primary btn--sm js-add"
                    data-id="{{ $product['id'] }}"
                    data-name="{{ $product['name'] }}"
                    data-price="{{ $product['price']['final'] }}"
                    data-image="{{ $product['image']['src'] }}">Aggiungi</button>
        </div>
    </div>
</li>
