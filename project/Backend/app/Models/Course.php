<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Course extends Model
{
    protected $fillable = [
        'title',
        'description',
        'image',
        'category',
        'date',
    ];
    public function episodes()
    {
        return $this->hasMany(episode::class, 'course_id');
    }
    public function enrolls()
    {
        return $this->hasMany(enroll::class, 'course_id');
    }
}
