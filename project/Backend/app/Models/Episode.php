<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Episode extends Model
{
    protected $fillable = [
        'course_id',
        'title',
        'description',
        'Video',
    ];
        public function course()
    {
        return $this->belongsTo(course::class, 'course_id');
    }
}
