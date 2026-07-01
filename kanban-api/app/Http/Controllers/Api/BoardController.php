<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Board;
use App\Http\Requests\Board\StoreBoardRequest;
use Illuminate\Http\Request;

class BoardController extends Controller
{

    public function index(Request $request)
    {
        $user = $request->user();

        try {

            if ($user->role_id === 3) {
                $boards = Board::all();
            } else {
                $boards = Board::where('role_id', $user->role_id)->get();
            }

            return response()->json($boards);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Erro ao listar boards',
                'errors' => $e->getMessage(),
            ], 422);
        }
    }

    public function store(StoreBoardRequest $request)
    {
        $user = $request->user();

        if ($request->role_id !== $user->role_id) {
            return response()->json([
                'message' => 'Você não tem permissão para criar board para esse setor',
            ], 403);
        }


        try {
            $board = Board::create($request->validated());
            return response()->json($board, 201);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Erro ao criar board',
                'errors' => $e->getMessage(),
            ], 422);
        }
    }

    public function show(Request $request, String $id)
    {
        $user = $request->user();

        try {
            if ($user->role_id === 3) {
                $board = Board::where('id', $id)->with(['backlogs'])->firstOrFail();
            } else {
                $board = Board::where('id', $id)
                ->where('role_id', $user->role_id)
                ->with(['backlogs'])
                ->firstOrFail();
            }

            return response()->json($board);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Board não encontrado',
                'errors' => $e->getMessage(),
            ], 404);
        }
    }

    public function update(StoreBoardRequest $request, String $id)
    {
        $user = $request->user();

        if ($request->role_id !== 3 ) {
            if ($request->role_id !== $user->role_id) {
                return response()->json([
                    'message' => 'Você não tem permissão para atualizar o board para esse cargo.',
                ], 403);
            }
        }

        try {
            $board = Board::findOrFail($id);
            $board->update($request->validated());

            return response()->json($board);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Board não encontrado',
                'errors' => $e->getMessage(),
            ], 404);
        }
    }

    public function destroy(Request $request, String $id)
    {
        $user = $request->user();

        try {
            if ($user->role_id === 3) {
                $board = Board::findOrFail($id);
            } else {
                $board = Board::where('id', $id)
                ->where('role_id', $user->role_id)
                ->firstOrFail();
            }

            $board->delete();

            return response()->json([
                'message' => 'Board removido'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Board não encontrado',
                'errors' => $e->getMessage(),
            ], 404);
        }
    }
}
