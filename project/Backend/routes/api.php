<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\CourseController;
use App\Http\Controllers\EnrollController;
use App\Http\Controllers\EpisodeController;
use App\Http\Controllers\Auth\AuthController;

//------------------------------Auth Routes----------------
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::post('/register-admin', [AuthController::class, 'RegisterAdmin']);
Route::post('/login-admin', [AuthController::class, 'LoginAdmin']);

//-----------------------------------Admin----------------
Route::middleware(['auth:sanctum', 'isAdmin'])->prefix('/admin')->group(function () {
    //-----------------------courses-----------------------
    Route::get('/courses', [CourseController::class, 'withEpisodes']);
    Route::get('/courses/{courses}', [CourseController::class, 'shoWithEpisodes']);
    Route::post('/courses', [CourseController::class, 'store']);
    Route::post('/courses/{courses}', [CourseController::class, 'update']);
    Route::delete('/courses/{courses}', [CourseController::class, 'destroy']);
        //-----------------------episodes-----------------------
    Route::get('/episodes/{episodes}', [EpisodeController::class, 'showID']);
    Route::post('/episodes', [EpisodeController::class, 'store']);
    Route::post('/episodes/{episodes}', [EpisodeController::class, 'update']);
    Route::delete('/episodes/{episodes}', [EpisodeController::class, 'destroy']);
      //---------------------------enroll-----------------------
    Route::get('/enroll', [EnrollController::class, 'index']);
    Route::post('/enroll', [EnrollController::class, 'storeAdmin']);
    Route::get('/enroll/{enroll}', [EnrollController::class, 'showid']);
    Route::post('/enroll/{enroll}', [EnrollController::class, 'update']);
    Route::delete('/enroll/{enroll}', [EnrollController::class, 'destroy']);
});

//--------------------------------------User----------------
Route::middleware('auth:sanctum')->prefix('/user')->group(function () {
    //-------------------------------courses-----------------------
    Route::get('/courses', [CourseController::class, 'index']);
    Route::get('/courses/{courses}', [CourseController::class, 'show']);
    Route::get('/episodes/{episodes}', [EpisodeController::class, 'show']);
    //----------------------------------Enroll-----------------------
    Route::get('/enroll', [EnrollController::class, 'show']);
    Route::post('/enroll', [EnrollController::class, 'store']);
    Route::delete('/enroll/{enroll}', [EnrollController::class, 'destroy']);

});
