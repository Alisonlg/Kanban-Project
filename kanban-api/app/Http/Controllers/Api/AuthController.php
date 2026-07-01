<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use App\Http\Requests\Auth\ProfileRequest;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use App\Http\Requests\Auth\RegisterRequest;
use App\Http\Requests\Auth\UploadAvatarRequest;
use Exception;

class AuthController extends Controller
{
    public function register(RegisterRequest $request)
    {
        $data = $request->validated();

        try {
            $user = new User();
            $user->fill($data);
            $user->password = Hash::make($data['password']);
            $user->save();

            $token = $user->createToken('auth_token')->plainTextToken;

            return response()->json([
                'user' => $user,
                'token' => $token
            ], 201);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Erro ao registrar usuário',
                'errors' => $e->getMessage(),
            ], 422);
        }
    }

    public function login(LoginRequest $request)
    {
        $data = $request->validated();

        try {
            $user = User::where('email', $data['email'])->first();

            if (!$user || !Hash::check($data['password'], $user->password)) {
                throw new Exception();
            }

            $user->tokens()->delete();
            $token = $user->createToken('auth_token')->plainTextToken;

            return response()->json([
                'user' => $user,
                'token' => $token
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Usuário ou senha inválidos',
                'errors' => $e->getMessage(),
            ], 401);
        }
    }

    public function profile(ProfileRequest $request)
    {
        $data = $request->validated();
        $logged = $request->user();

        if ($logged->id !== $request->user()->id and $logged->role_id !== 3) {
            return response()->json([
                'message' => 'Não autorizado',
            ], 403);
        }

        if (isset($data['role_id']) && $logged->role_id !== 3) {
            return response()->json([
                'message' => 'Não autorizado a alterar o cargo',
            ], 403);
        }

        if(isset($data['password'])) {
            $data['password'] = Hash::make($data['password']);
        }

        try {
            $user = User::find($logged->id);
            $user->fill($data);
            $user->save();
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Erro ao atualizar perfil',
                'errors' => $e->getMessage(),
            ], 422);
        }
    }

    public function uploadAvatar(UploadAvatarRequest $request)
    {
        $file = $request->file('avatar');
        $logged = $request->user();

        if ($logged->id !== $request->user()->id) {
            return response()->json([
                'message' => 'Não autorizado',
            ], 403);
        }

        try {
            $user = User::find($logged->id);
            if ($user->avatar) {
                \Storage::disk('public')->delete($user->avatar);
            }
            $user->avatar = $file->store('avatars', 'public');
            $user->save();
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Erro ao atualizar foto de perfil',
                'errors' => $e->getMessage(),
            ], 422);
        }
    }

    public function me(Request $request)
    {
        return response()->json($request->user());
    }

    public function logout(Request $request)
    {
        $request->user()->tokens()->delete();

        return response()->json([
            'message' => 'Logout realizado'
        ]);
    }
}
