<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\TransactionController;

// Test route
Route::get('test', function () {
    return response()->json(['message' => 'API is working!']);
});

// Transaction routes
Route::get('transactions', [TransactionController::class, 'index']);
Route::post('transactions', [TransactionController::class, 'store']);
