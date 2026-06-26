<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Bidang;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;

class UserController extends Controller
{
    public function index()
    {
        return Inertia::render('Users/Index', [
            'users' => User::with('bidang')->latest()->get(),
            'bidangs' => Bidang::all(),
        ]);
    }

    public function create()
    {
        return Inertia::render('Users/Create', [
            'bidangs' => Bidang::all()
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nip' => 'required|unique:users,nip',
            'name' => 'required',
            'email' => 'required|email|unique:users,email',
            'jabatan' => 'required',
            'role' => 'required',
            'bidang_id' => 'required',
            'password' => 'required|min:6',
        ]);

        $validated['password'] = Hash::make($validated['password']);

        User::create($validated);

        return redirect('/users')
            ->with('success', 'User berhasil ditambahkan');
    }

    public function edit(User $user)
    {
        return Inertia::render('Users/Edit', [
            'user' => $user,
            'bidangs' => Bidang::all()
        ]);
    }

    public function update(Request $request, User $user)
    {
        $validated = $request->validate([
            'nip' => 'required|unique:users,nip,' . $user->id,
            'name' => 'required',
            'email' => 'required|email|unique:users,email,' . $user->id,
            'jabatan' => 'required',
            'role' => 'required',
            'bidang_id' => 'required',
            'password' => 'required|min:6'
        ]);

        $user->update($validated);

        return redirect('/users')
            ->with('success', 'User berhasil diupdate');
    }

    public function destroy(User $user)
    {
        $user->delete();

        return redirect('/users')
            ->with('success', 'User berhasil dihapus');
    }
}
