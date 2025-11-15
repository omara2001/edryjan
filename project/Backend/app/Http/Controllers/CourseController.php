<?php

namespace App\Http\Controllers;

use App\Models\course;
use Illuminate\Http\Request;
use App\Http\Resources\CourseResource;

class CourseController extends Controller
{
    public function index()
    {
        $courses = course::all();
        if (!$courses) {
            return response()->json([
                'message' => 'No courses found.',
                'status' => 404
            ]);
        }
        $data = $courses->map(function ($course) {
          return[
            'id' => $course->id,
            'title' => $course->title,
            'description' => $course->description,
            'image' => asset('storage/Courses_images/'.$course->image),
            'category' => $course->category,
            'date' => $course->date,
          ];
        });

        return response()->json([
            'message' => 'Courses fetched successfully.',
            'courses' => $data,
            'status' => 200
        ]);
    }
    public function withEpisodes()
    {
        $courses = course::all();
        if (!$courses) {
            return response()->json([
                'message' => 'No courses found.',
                'status' => 404
            ]);
        }

        return response()->json([
            'message' => 'Courses fetched successfully.',
            'courses' => CourseResource::collection($courses),
            'status' => 200
        ]);
    }
    public function show($id)
    {
        $course = course::with('episodes')->find($id);
        if (!$course) {
            return response()->json([
                'message' => 'Course not found.',
                'status' => 404
            ]);
        }

        return response()->json([
            'message' => 'Course fetched successfully.',
            'course' => [
                'id' => $course->id,
                'title' => $course->title,
                'description' => $course->description,
                'image' => asset('storage/Courses_images/'.$course->image),
                'category' => $course->category,
                'date' => $course->date,
            ],
            'status' => 200
        ]);
    }
    public function shoWithEpisodes($id)
    {
        $course = course::with('episodes')->find($id);
        if (!$course) {
            return response()->json([
                'message' => 'Course not found.',
                'status' => 404
            ]);
        }

        return response()->json([
            'message' => 'Course fetched successfully.',
            'course' => new CourseResource($course),
            'status' => 200
        ]);
    }
    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'image' => 'required|image|mimes:jpeg,png,jpg,gif|max:2048',
            'category' => 'required|string|max:255',
        ]);

        $course = new course();
        $course->title = $request->title;
        $course->description = $request->description;
        if ($request->hasFile('image')) {
            $imageName = time() . '.' . $request->image->extension();
            $request->image->move(public_path('storage/Courses_images/'), $imageName);
        }
        $course->image = $imageName;
        $course->category = $request->category;
        $course->date = now();
        $course->save();

        return response()->json([
            'status' => 'success',
            'message' => 'Course created successfully',
            'course' => new CourseResource($course),
        ], 201);
    }
    public function update(Request $request, course $courses)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'category' => 'required|string|max:255',
        ]);

        $courses->title = $request->title;
        $courses->description = $request->description;
        if ($request->hasFile('image')) {
            if ($courses->image !== 'courses.jpg') {
                $oldImagePath = public_path('storage/Courses_images/' . $courses->image);
                if (file_exists($oldImagePath)) {
                    unlink($oldImagePath);
                }
            }
            // رفع الصورة الجديدة
            $imageName = time() . '.' . $request->image->extension();
            $request->image->move(public_path('storage/Courses_images/'), $imageName);
        } else {
            $imageName = $user->image ?? 'courses.jpg';
        }
        $courses->image = $imageName;
        $courses->category = $request->category;
        $courses->date = now();
        $courses->save();

        return response()->json([
            'status' => 'success',
            'message' => 'Course updated successfully',
            'course' => new CourseResource($courses),
        ], 200);
    }
    public function destroy(course $courses)
    {
        if ($courses->image !== 'courses.jpg') {
            $oldImagePath = public_path('storage/Courses_images/' . $courses->image);
            if (file_exists($oldImagePath)) {
                unlink($oldImagePath);
            }
        }
        $courses->delete();
        return response()->json([
            'status' => 'success',
            'message' => 'Course deleted successfully',
        ], 200);
    }
}
