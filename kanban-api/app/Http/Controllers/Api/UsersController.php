<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\ProfileRequest;
use App\Models\User;
use Illuminate\Http\Request;
use Exception;

class UsersController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();

        try {
            $boards = User::all();
            return response()->json($boards);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Erro ao listar usuários',
                'errors' => $e->getMessage(),
            ], 422);
        }
    }

    public function update(ProfileRequest $request, String $id)
    {
        $user = $request->user();

        if ($user->role_id !== 3) {
            return response()->json([
                'message' => 'Você não tem permissão para atualizar usuários.',
            ], 403);
        }

        try {
            $userrq = User::findOrFail($id);
            $userrq->update($request->validated());
            return response()->json($userrq);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Erro ao alterar usuário',
                'errors' => $e->getMessage(),
            ], 404);
        }
    }
}
