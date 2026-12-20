/**
 * Interactividad de la landing con jQuery:
 *  - filtro por categoría + búsqueda por nombre (client-side, sin recargar)
 *  - menú móvil
 *  - validación del formulario de contacto
 */
(function ($) {
    "use strict";

    // Minúsculas y sin acentos, para una búsqueda tolerante ("età" ~ "eta").
    function normalize(value) {
        return (value || "")
            .toString()
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .trim();
    }

    $(function () {
        var state = { category: "tutti", query: "" };
        var $cards = $(".js-card");
        var $count = $(".js-result-count");
        var $empty = $(".js-empty");

        // Aplica categoría + búsqueda sobre la grilla.
        function apply() {
            var q = normalize(state.query);
            var visible = 0;

            $cards.each(function () {
                var $card = $(this);
                var matchCat =
                    state.category === "tutti" ||
                    $card.data("category") === state.category;
                var matchQuery =
                    q === "" || normalize($card.data("name")).indexOf(q) !== -1;
                var show = matchCat && matchQuery;

                $card.toggle(show);
                if (show) visible++;
            });

            $count.text(visible);
            $empty.prop("hidden", visible !== 0);
        }

        // Filtros por categoría.
        $(".js-filters").on("click", ".filter", function () {
            var $btn = $(this);
            $(".filter").removeClass("filter--active").attr("aria-pressed", "false");
            $btn.addClass("filter--active").attr("aria-pressed", "true");
            state.category = $btn.data("filter");
            apply();
        });

        // Buscador.
        $(".js-search").on("input", function () {
            state.query = $(this).val();
            apply();
        });

        // Reset desde el estado "sin resultados".
        $(".js-reset").on("click", function () {
            state.category = "tutti";
            state.query = "";
            $(".js-search").val("");
            $(".filter").removeClass("filter--active").attr("aria-pressed", "false");
            $('.filter[data-filter="tutti"]')
                .addClass("filter--active")
                .attr("aria-pressed", "true");
            apply();
        });

        // Menú móvil.
        $(".js-menu-toggle").on("click", function () {
            var open = $(".site-header").toggleClass("is-open").hasClass("is-open");
            $(this)
                .attr("aria-expanded", open ? "true" : "false")
                .attr("aria-label", open ? "Chiudi il menu" : "Apri il menu");
        });

        // --- Ordenamiento del catálogo -----------------------------------------
        function sortCards(key) {
            var $grid = $(".js-grid");
            var cards = $grid.children(".js-card").toArray();
            cards.sort(function (a, b) {
                var pa = parseInt(a.getAttribute("data-price"), 10);
                var pb = parseInt(b.getAttribute("data-price"), 10);
                if (key === "prezzo-asc") return pa - pb;
                if (key === "prezzo-desc") return pb - pa;
                // "rilevanza": los destacados primero.
                return (
                    (b.getAttribute("data-featured") === "1" ? 1 : 0) -
                    (a.getAttribute("data-featured") === "1" ? 1 : 0)
                );
            });
            $grid.append(cards);
        }
        $(".js-sort").on("change", function () {
            sortCards($(this).val());
        });
        sortCards("rilevanza"); // orden inicial igual que la Versión A

        // --- Carrito (persistido en localStorage) ------------------------------
        var CART_KEY = "giunti.cart.v1";
        var cart = readCart();

        function readCart() {
            try {
                return JSON.parse(localStorage.getItem(CART_KEY)) || [];
            } catch (e) {
                return [];
            }
        }
        function writeCart() {
            try {
                localStorage.setItem(CART_KEY, JSON.stringify(cart));
            } catch (e) {}
        }
        // Formatea céntimos como moneda italiana: 125000 → "1.250,00 €".
        function euro(cents) {
            var v = (cents / 100).toFixed(2).split(".");
            v[0] = v[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
            return v[0] + "," + v[1] + " €";
        }
        function cartCount() {
            return cart.reduce(function (s, i) { return s + i.qty; }, 0);
        }
        function renderCart() {
            var $items = $(".js-cart-items").empty();
            cart.forEach(function (item) {
                var $li = $(
                    '<li class="cart-item">' +
                        '<img class="cart-item__img" src="' + item.image + '" alt="">' +
                        '<div class="cart-item__body">' +
                            '<p class="cart-item__name"></p>' +
                            '<div class="cart-item__row">' +
                                '<div class="qty">' +
                                    '<button type="button" class="qty__btn js-qty-dec" aria-label="Diminuisci quantità">−</button>' +
                                    '<span class="qty__val"></span>' +
                                    '<button type="button" class="qty__btn js-qty-inc" aria-label="Aumenta quantità">+</button>' +
                                '</div>' +
                                '<span class="cart-item__total"></span>' +
                            '</div>' +
                        '</div>' +
                        '<button type="button" class="cart-item__remove js-remove" aria-label="Rimuovi dal carrello">×</button>' +
                    '</li>'
                );
                $li.attr("data-id", item.id);
                $li.find(".cart-item__name").text(item.name);
                $li.find(".qty__val").text(item.qty);
                $li.find(".cart-item__total").text(euro(item.price * item.qty));
                $items.append($li);
            });

            var count = cartCount();
            $(".js-cart-count").text(count).prop("hidden", count === 0);
            $(".js-cart-title-count").text(count > 0 ? "(" + count + ")" : "");
            $(".js-cart-subtotal").text(
                euro(cart.reduce(function (s, i) { return s + i.price * i.qty; }, 0))
            );
            var empty = cart.length === 0;
            $(".js-cart-empty").prop("hidden", !empty);
            $(".js-cart-footer").prop("hidden", empty);
            $(".js-cart-items").prop("hidden", empty);
        }
        function save() {
            writeCart();
            renderCart();
        }

        $(".js-grid").on("click", ".js-add", function () {
            var $b = $(this);
            var id = String($b.data("id"));
            var existing = cart.filter(function (i) { return i.id === id; })[0];
            if (existing) {
                existing.qty += 1;
            } else {
                cart.push({
                    id: id,
                    name: $b.data("name"),
                    price: parseInt($b.data("price"), 10),
                    image: $b.data("image"),
                    qty: 1,
                });
            }
            save();
            openCart();
        });

        $(".js-cart-items")
            .on("click", ".js-qty-inc", function () {
                var id = String($(this).closest(".cart-item").data("id"));
                cart.forEach(function (i) { if (i.id === id) i.qty += 1; });
                save();
            })
            .on("click", ".js-qty-dec", function () {
                var id = String($(this).closest(".cart-item").data("id"));
                cart.forEach(function (i) { if (i.id === id) i.qty -= 1; });
                cart = cart.filter(function (i) { return i.qty > 0; });
                save();
            })
            .on("click", ".js-remove", function () {
                var id = String($(this).closest(".cart-item").data("id"));
                cart = cart.filter(function (i) { return i.id !== id; });
                save();
            });

        $(".js-cart-clear").on("click", function () {
            cart = [];
            save();
        });

        function openCart() {
            $(".cart").addClass("is-open").attr("aria-hidden", "false");
            $("body").css("overflow", "hidden");
        }
        function closeCart() {
            $(".cart").removeClass("is-open").attr("aria-hidden", "true");
            $("body").css("overflow", "");
        }
        $(".js-cart-open").on("click", openCart);
        $(".js-cart-close").on("click", closeCart);
        $(document).on("keydown", function (e) {
            if (e.key === "Escape") closeCart();
        });

        renderCart();

        // --- Botón "volver all'inizio" -----------------------------------------
        var $top = $(".js-to-top");
        $(window).on("scroll", function () {
            $top.prop("hidden", window.scrollY <= 600);
        });
        $top.on("click", function () {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });

        // --- Validación del formulario de contacto -----------------------------
        var validators = {
            name: function (v) {
                return v.trim().length >= 2
                    ? ""
                    : "Il nome deve contenere almeno 2 caratteri.";
            },
            email: function (v) {
                if (v.trim() === "") return "L'email è obbligatoria.";
                return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
                    ? ""
                    : "Inserisci un indirizzo email valido.";
            },
            message: function (v) {
                return v.trim().length >= 10
                    ? ""
                    : "Il messaggio deve contenere almeno 10 caratteri.";
            },
        };

        function validateField($input) {
            var name = $input.attr("name");
            var msg = validators[name]($input.val());
            var $field = $input.closest(".field");
            $field.toggleClass("field--error", msg !== "");
            $field.find('.field__error[data-error-for="' + name + '"]').text(msg);
            return msg === "";
        }

        var $form = $(".js-form");

        $form.on("blur", ".field__input", function () {
            validateField($(this));
        });

        $form.on("submit", function (e) {
            e.preventDefault();

            var valid = true;
            $form.find(".field__input").each(function () {
                if (!validateField($(this))) valid = false;
            });
            if (!valid) return;

            // Sin backend: se oculta el formulario y se muestra el éxito.
            $form.find(".field, button[type=submit]").hide();
            $(".js-form-success").prop("hidden", false);
        });
    });
})(jQuery);
