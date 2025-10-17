<?php

use Illuminate\Support\Facades\Route;

// API test route at the beginning
Route::get('/api/test', function () {
    return response()->json(['message' => 'API is working!']);
});

Route::get('/', function () {
    return view('welcome');
});
