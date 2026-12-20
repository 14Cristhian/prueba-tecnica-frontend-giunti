{{-- Mapa de la sede (OpenStreetMap, sin API key) con tarjeta de dirección. --}}
@php
    $lat = 43.7731; $lng = 11.2566;
    $bbox = ($lng - 0.013) . '%2C' . ($lat - 0.006) . '%2C' . ($lng + 0.013) . '%2C' . ($lat + 0.006);
    $embed = "https://www.openstreetmap.org/export/embed.html?bbox={$bbox}&layer=mapnik&marker={$lat}%2C{$lng}";
    $directions = "https://www.google.com/maps/search/?api=1&query={$lat}%2C{$lng}";
@endphp
<div class="contact-map">
    <iframe class="contact-map__frame"
            title="Mappa della sede di Giunti Psychometrics a Firenze"
            src="{{ $embed }}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
    <div class="contact-map__card">
        <p class="contact-map__name">Giunti Psychometrics</p>
        <address class="contact-map__address">
            Via Fra' Paolo Sarpi 7A, Firenze<br>
            Lun–Ven · 9:00–18:00
        </address>
        <a href="{{ $directions }}" target="_blank" rel="noopener noreferrer" class="contact-map__link">
            Ottieni indicazioni →
        </a>
    </div>
</div>
