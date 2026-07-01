<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Backlog\StoreBacklogRequest;
use App\Http\Requests\Backlog\UpdateBacklogRequest;
use App\Models\Backlog;
use App\Models\Board;
use Illuminate\Http\Request;

class BacklogController extends Controller
{

    public function store(StoreBacklogRequest $request)
    {
        $user = $request->user();

        try {

            if ($user->role_id === 3) {
                $board = Board::findOrFail($request->board_id);
            } else {
                $board = Board::where('id', $request->board_id)
                    ->where('role_id', $user->role_id)
                    ->firstOrFail();
            }

            $backlog = $board->backlogs()->create([
                'titulo' => $request->titulo,
                'descricao' => $request->descricao,
                'ordem' => $request->ordem ?? 0
            ]);

            return response()->json($backlog, 201);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Erro ao criar backlog',
                'errors' => $e->getMessage(),
            ], 422);
        }
    }

    public function update(UpdateBacklogRequest $request, String $id)
    {

        $user = $request->user();

        try {
            if ($user->role_id === 3) {
                $backlog = Backlog::findOrFail($id);
            } else {
                $backlog = Backlog::where('id', $id)
                    ->whereHas('board', function ($query) use ($user) {
                        $query->where('role_id', $user->role_id);
                    })
                    ->firstOrFail();
            }

            $backlog->update($request->validated());
            return response()->json($backlog);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Backlog não encontrado',
                'errors' => $e->getMessage(),
            ], 404);
        }
    }

    public function destroy(Request $request, String $id)
    {

        $user = $request->user();

        try {

            if ($user->role_id === 3) {
                $backlog = Backlog::findOrFail($id);
            } else {
                $backlog = Backlog::where('id', $id)
                    ->whereHas('board', function ($query) use ($user) {
                        $query->where('role_id', $user->role_id);
                    })
                    ->firstOrFail();
            }

            $backlog->delete();
            return response()->json(['message' => 'Backlog removido']);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Backlog não encontrado',
                'errors' => $e->getMessage(),
            ], 404);
        }
    }
}
