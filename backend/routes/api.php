<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ProductoController;

// Consultar los productos de la papelería
Route::get('/productos', [ProductoController::class, 'index']);

// Registrar un nuevo producto
Route::post('/productos', [ProductoController::class, 'store']);