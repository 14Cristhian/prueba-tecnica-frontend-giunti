<?php

namespace App\Data;

/**
 * Datos ficticios del catálogo (los mismos de la Versión A / Next.js).
 *
 * Nombres, autores y precios son inventados para la prueba: no referencian
 * ningún instrumento psicométrico real ni material protegido. Los precios se
 * guardan en céntimos y se formatean al renderizar.
 */
class Catalog
{
    /** Categorías del catálogo (el filtro "tutti" vive en la UI). */
    public static function categories(): array
    {
        return [
            ['id' => 'clinica-neuropsicologia', 'label' => 'Clinica e Neuropsicologia'],
            ['id' => 'scuola-eta-evolutiva',    'label' => 'Scuola ed Età evolutiva'],
            ['id' => 'lavoro-organizzazioni',   'label' => 'Lavoro e Organizzazioni'],
            ['id' => 'formazione',              'label' => 'Formazione'],
        ];
    }

    /** Metadatos de cada formato: etiqueta + color del punto indicador. */
    public static function formats(): array
    {
        return [
            'cartaceo'     => ['label' => 'Cartaceo',     'dot' => '#f59e0b'],
            'digitale'     => ['label' => 'Digitale',     'dot' => '#2d6cac'],
            'corso-online' => ['label' => 'Corso online', 'dot' => '#0ea5e9'],
            'in-presenza'  => ['label' => 'In presenza',  'dot' => '#8b5cf6'],
        ];
    }

    /** 10 productos en 4 categorías. `price` en céntimos de euro. */
    public static function products(): array
    {
        $img = fn (string $id) =>
            "https://images.unsplash.com/photo-{$id}?auto=format&fit=crop&w=900&q=70";

        return [
            [
                'id' => 'svu-a', 'kind' => 'test',
                'name' => "Scala di Valutazione dell'Umore Adulto",
                'summary' => 'Strumento self-report per lo screening del tono dell\'umore e dei sintomi affettivi nell\'adulto.',
                'categoryId' => 'clinica-neuropsicologia', 'format' => 'cartaceo',
                'author' => 'Dott.ssa Elena Ferraro', 'ageRange' => '18–75 anni',
                'price' => ['original' => 125000, 'final' => 99900],
                'image' => ['src' => $img('1573497620053-ea5300f94f21'), 'alt' => 'Professionista durante un colloquio clinico'],
                'featured' => true,
            ],
            [
                'id' => 'bnb', 'kind' => 'test',
                'name' => 'Batteria Neurocognitiva Breve',
                'summary' => 'Valutazione rapida delle funzioni cognitive: attenzione, memoria ed efficienza esecutiva.',
                'categoryId' => 'clinica-neuropsicologia', 'format' => 'digitale',
                'author' => 'Prof. Marco Vitali', 'ageRange' => '16–90 anni',
                'price' => ['original' => 89000, 'final' => 75650],
                'image' => ['src' => $img('1559757148-5c350d0d3c56'), 'alt' => 'Illustrazione astratta di connessioni neurali'],
                'featured' => false,
            ],
            [
                'id' => 'ssp', 'kind' => 'test',
                'name' => 'Scala dello Stress Percepito',
                'summary' => 'Misura la percezione soggettiva dello stress e delle risorse di coping negli ultimi trenta giorni.',
                'categoryId' => 'clinica-neuropsicologia', 'format' => 'cartaceo',
                'author' => 'Dott.ssa Marta Esposito', 'ageRange' => '16+ anni',
                'price' => ['original' => 42000, 'final' => 37800],
                'image' => ['src' => $img('1499209974431-9dddcece7f88'), 'alt' => 'Persona che compila un questionario'],
                'featured' => false,
            ],
            [
                'id' => 'pas', 'kind' => 'test',
                'name' => 'Profilo di Apprendimento Scolastico',
                'summary' => 'Protocollo per individuare punti di forza e fragilità negli apprendimenti della scuola primaria.',
                'categoryId' => 'scuola-eta-evolutiva', 'format' => 'cartaceo',
                'author' => 'Dott.ssa Giulia Romano', 'ageRange' => '6–13 anni',
                'price' => ['original' => 64000, 'final' => 57600],
                'image' => ['src' => $img('1503676260728-1c00da094a0b'), 'alt' => 'Bambini che studiano in classe'],
                'featured' => false,
            ],
            [
                'id' => 'qaa', 'kind' => 'test',
                'name' => 'Questionario sulle Abilità Attentive',
                'summary' => 'Strumento multi-informatore per l\'osservazione dell\'attenzione e dell\'autoregolazione in età scolare.',
                'categoryId' => 'scuola-eta-evolutiva', 'format' => 'digitale',
                'author' => 'Dott. Luca Bianchi', 'ageRange' => '7–16 anni',
                'price' => ['original' => 48000, 'final' => 40800],
                'image' => ['src' => $img('1522202176988-66273c2fd55f'), 'alt' => 'Studenti che collaborano con un laptop'],
                'featured' => false,
            ],
            [
                'id' => 'icm', 'kind' => 'test',
                'name' => 'Inventario delle Competenze Manageriali',
                'summary' => 'Assessment delle competenze di leadership e decision-making per percorsi di sviluppo manageriale.',
                'categoryId' => 'lavoro-organizzazioni', 'format' => 'digitale',
                'author' => 'Dott.ssa Sara Conti', 'ageRange' => '21+ anni',
                'price' => ['original' => 76000, 'final' => 60800],
                'image' => ['src' => $img('1521737604893-d14cc237f11d'), 'alt' => 'Team di lavoro in riunione'],
                'featured' => true,
            ],
            [
                'id' => 'ibo', 'kind' => 'test',
                'name' => 'Indice di Benessere Organizzativo',
                'summary' => 'Rileva clima, engagement e fattori di rischio psicosociale all\'interno dei team di lavoro.',
                'categoryId' => 'lavoro-organizzazioni', 'format' => 'digitale',
                'author' => 'Dott. Paolo Greco', 'ageRange' => '18+ anni',
                'price' => ['original' => 54000, 'final' => 48600],
                'image' => ['src' => $img('1497366754035-f200968a6e72'), 'alt' => 'Ufficio open space luminoso'],
                'featured' => false,
            ],
            [
                'id' => 'corso-valutazione-clinica', 'kind' => 'corso',
                'name' => 'Corso di Perfezionamento in Valutazione Clinica',
                'summary' => 'Percorso avanzato su somministrazione, scoring e restituzione nella pratica clinica.',
                'categoryId' => 'formazione', 'format' => 'corso-online',
                'author' => 'Prof.ssa Chiara Longo', 'startDate' => '2026-03-10',
                'price' => ['original' => 149000, 'final' => 119200],
                'image' => ['src' => $img('1524178232363-1fb2b075b655'), 'alt' => 'Docente durante una lezione'],
                'featured' => true,
            ],
            [
                'id' => 'workshop-eta-evolutiva', 'kind' => 'corso',
                'name' => "Workshop di Assessment per l'Età Evolutiva",
                'summary' => 'Due giornate pratiche sull\'uso degli strumenti di valutazione con bambini e adolescenti.',
                'categoryId' => 'formazione', 'format' => 'in-presenza',
                'author' => 'Dott.ssa Francesca Mariani', 'startDate' => '2026-04-22',
                'price' => ['original' => 69000, 'final' => 58650],
                'image' => ['src' => $img('1509062522246-3755977927d7'), 'alt' => 'Materiali didattici su un tavolo'],
                'featured' => false,
            ],
            [
                'id' => 'master-psicologia-lavoro', 'kind' => 'corso',
                'name' => 'Master in Psicologia del Lavoro',
                'summary' => 'Programma annuale su selezione, sviluppo del personale e benessere organizzativo.',
                'categoryId' => 'formazione', 'format' => 'corso-online',
                'author' => 'Prof. Alberto Russo', 'startDate' => '2026-05-05',
                'price' => ['original' => 219000, 'final' => 175200],
                'image' => ['src' => $img('1454165804606-c3d57bc86b40'), 'alt' => 'Professionista che segue una lezione online'],
                'featured' => false,
            ],
        ];
    }

    /** Formatea céntimos como moneda italiana: 125000 → "1.250,00 €". */
    public static function formatPrice(int $cents): string
    {
        return number_format($cents / 100, 2, ',', '.') . ' €';
    }

    /** Porcentaje de descuento redondeado (0 si no hay oferta). */
    public static function discountPercent(array $price): int
    {
        if ($price['final'] >= $price['original'] || $price['original'] === 0) {
            return 0;
        }

        return (int) round((1 - $price['final'] / $price['original']) * 100);
    }

    /** Fecha ISO (YYYY-MM-DD) → forma larga italiana: "10 marzo 2026". */
    public static function formatDate(string $iso): string
    {
        $months = [
            1 => 'gennaio', 2 => 'febbraio', 3 => 'marzo', 4 => 'aprile',
            5 => 'maggio', 6 => 'giugno', 7 => 'luglio', 8 => 'agosto',
            9 => 'settembre', 10 => 'ottobre', 11 => 'novembre', 12 => 'dicembre',
        ];

        [$year, $month, $day] = array_map('intval', explode('-', $iso));

        return "{$day} {$months[$month]} {$year}";
    }
}
