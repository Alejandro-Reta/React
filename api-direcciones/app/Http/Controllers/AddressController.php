<?php

namespace App\Http\Controllers;

use App\Models\Address;
use Illuminate\Http\Request;

class AddressController extends Controller
{
    // Obtener todas las direcciones
    public function index()
    {
        return response()->json(Address::all());
    }

    // Guardar una nueva dirección
    public function store(Request $request)
    {
        $address = Address::create($request->all());
        return response()->json($address, 201);
    }

    // Actualizar dirección
    public function update(Request $request, $id)
    {
        $address = Address::findOrFail($id);
        $address->update($request->all());
        return response()->json($address, 200);
    }

    // Eliminar dirección
    public function destroy($id)
    {
        Address::destroy($id);
        return response()->json(null, 204);
    }
}
