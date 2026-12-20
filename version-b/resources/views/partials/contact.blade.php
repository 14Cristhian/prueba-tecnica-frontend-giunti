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
                <li><span class="contact__label">Email</span><span>info@giuntipsy.example</span></li>
                <li><span class="contact__label">Telefono</span><span>+39 055 650 301</span></li>
                <li><span class="contact__label">Sede</span><span>Via Fra' Paolo Sarpi 7A, Firenze</span></li>
                <li><span class="contact__label">Orari</span><span>Lun–Ven · 9:00–18:00</span></li>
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
