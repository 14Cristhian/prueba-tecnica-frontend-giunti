<?php

use App\Data\Catalog;
use Illuminate\Support\Facades\Route;

/*
 * Única ruta de la landing. Pasa los datos del catálogo a la vista; el
 * filtrado, la búsqueda y la validación ocurren client-side con jQuery.
 */
Route::get('/', function () {
    return view('home', [
        'categories' => Catalog::categories(),
        'formats'    => Catalog::formats(),
        'products'   => Catalog::products(),
    ]);
})->name('home');
