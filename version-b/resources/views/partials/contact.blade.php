{{-- Contacto: información + formulario validado client-side con jQuery. --}}
<section id="contatti" class="contact">
    <div class="container contact__wrap">
        <div class="contact__grid">
        <div class="contact__info">
            <span class="eyebrow">
                <span class="eyebrow__index">03</span>
                <span class="eyebrow__rule"></span> Contatti
            </span>
            <h2 class="section__title">Parliamo del tuo progetto</h2>
            <p class="section__text">
                Hai bisogno di supporto nella scelta degli strumenti o vuoi
                informazioni sui percorsi di formazione? Scrivici.
            </p>
            <ul class="contact__details">
                <li class="contact-detail">
                    <a class="contact-detail__link" href="mailto:info@giuntipsy.example">
                        <span class="contact-detail__icon">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                            </svg>
                        </span>
                        <span class="contact-detail__text">
                            <span class="contact-detail__label">Email</span>
                            <span class="contact-detail__value">info@giuntipsy.example</span>
                        </span>
                    </a>
                </li>
                <li class="contact-detail">
                    <a class="contact-detail__link" href="tel:+390556503001">
                        <span class="contact-detail__icon">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                            </svg>
                        </span>
                        <span class="contact-detail__text">
                            <span class="contact-detail__label">Telefono</span>
                            <span class="contact-detail__value">+39 055 650 301</span>
                        </span>
                    </a>
                </li>
                <li class="contact-detail">
                    <div class="contact-detail__link">
                        <span class="contact-detail__icon">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
                            </svg>
                        </span>
                        <span class="contact-detail__text">
                            <span class="contact-detail__label">Sede</span>
                            <span class="contact-detail__value">Via Fra' Paolo Sarpi 7A, Firenze</span>
                        </span>
                    </div>
                </li>
                <li class="contact-detail">
                    <div class="contact-detail__link">
                        <span class="contact-detail__icon">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                            </svg>
                        </span>
                        <span class="contact-detail__text">
                            <span class="contact-detail__label">Orari</span>
                            <span class="contact-detail__value">Lun–Ven · 9:00–18:00</span>
                        </span>
                    </div>
                </li>
            </ul>
        </div>

        <form class="form js-form" novalidate>
            <div class="field">
                <label class="field__label" for="name">Nome <span>*</span></label>
                <input class="field__input" id="name" name="name" type="text"
                       placeholder="Il tuo nome" autocomplete="name">
                <p class="field__error" data-error-for="name" role="alert"></p>
            </div>

            <div class="field">
                <label class="field__label" for="email">Email <span>*</span></label>
                <input class="field__input" id="email" name="email" type="email"
                       placeholder="nome@esempio.it" autocomplete="email">
                <p class="field__error" data-error-for="email" role="alert"></p>
            </div>

            <div class="field">
                <label class="field__label" for="message">Messaggio <span>*</span></label>
                <textarea class="field__input field__input--area" id="message" name="message"
                          rows="5" placeholder="Scrivi il tuo messaggio…"></textarea>
                <p class="field__error" data-error-for="message" role="alert"></p>
            </div>

            <button type="submit" class="btn btn--accent btn--lg">Invia messaggio</button>

            <div class="form__success js-form-success" hidden role="status">
                <strong>Messaggio inviato!</strong>
                Grazie per averci contattato. Il nostro team ti risponderà al più presto.
            </div>
        </form>
        </div>

        @include('partials.contact-map')
    </div>
</section>
