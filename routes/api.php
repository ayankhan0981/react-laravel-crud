<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\PostController;

Route::apiResource('posts', PostController::class);


Route::get('/posts', function () {
    return [
        ['id' => 1, 'title' => 'First Post', 'content' => 'This is the first post.'],
        ['id' => 2, 'title' => 'Second Post', 'content' => 'This is the second post.'],
        ['id' => 3, 'title' => 'Third Post', 'content' => 'React + Laravel working perfectly!'],
    ];
});
