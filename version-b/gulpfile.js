/**
 * Pipeline de assets (Gulp) — requisito de la prueba.
 *
 *  - Stylus (BEM) → public/css/main.css
 *  - jQuery + resources/js/app.js → public/js/
 */
const { src, dest, watch, series, parallel } = require("gulp");
const stylus = require("gulp-stylus");
const cleanCSS = require("gulp-clean-css");
const concat = require("gulp-concat");
const terser = require("gulp-terser");

/** Compila Stylus a CSS minificado. */
function styles() {
  return src("resources/stylus/main.styl")
    .pipe(stylus())
    .pipe(cleanCSS())
    .pipe(dest("public/css"));
}

/** Empaqueta jQuery + app en un único bundle minificado (menos requests). */
function scripts() {
  return src(["node_modules/jquery/dist/jquery.min.js", "resources/js/app.js"])
    .pipe(concat("app.bundle.js"))
    .pipe(terser())
    .pipe(dest("public/js"));
}

/** Recompila al guardar cambios. */
function watchFiles() {
  watch("resources/stylus/**/*.styl", styles);
  watch("resources/js/**/*.js", scripts);
}

exports.styles = styles;
exports.scripts = scripts;
exports.build = parallel(styles, scripts);
exports.watch = series(parallel(styles, scripts), watchFiles);
exports.default = exports.build;
