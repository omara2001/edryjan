<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Enroll extends Model
{
   protected $fillable = [
        'user_id',
        'course_id',
        'payment_status',
    ];
    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }
    public function course()
    {
        return $this->belongsTo(course::class, 'course_id');
    }
}
