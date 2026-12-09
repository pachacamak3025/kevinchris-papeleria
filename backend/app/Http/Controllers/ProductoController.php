<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ProductoController extends Controller
{
    // Mostrar los productos de la papelería
    public function index()
    {
        $productos = [
            [
                'id' => 1,
                'nombre' => 'Cuaderno universitario',
                'categoria' => 'Cuadernos',
                'precio' => 2.50,
                'stock' => 30
            ],
            [
                'id' => 2,
                'nombre' => 'Esfero azul',
                'categoria' => 'Escritura',
                'precio' => 0.50,
                'stock' => 100
            ],
            [
                'id' => 3,
                'nombre' => 'Resma de papel A4',
                'categoria' => 'Papel',
                'precio' => 4.75,
                'stock' => 25
            ]
        ];

        return response()->json($productos);
    }

    // Registrar y validar un producto
    public function store(Request $request)
    {
        $producto = $request->validate([
            'nombre' => 'required|string|max:100',
            'categoria' => 'required|string|max:100',
            'precio' => 'required|numeric|min:0',
            'stock' => 'required|integer|min:0'
        ]);

        return response()->json([
            'mensaje' => 'Producto registrado correctamente (simulación)',
            'producto' => $producto
        ], 201);
    }
}