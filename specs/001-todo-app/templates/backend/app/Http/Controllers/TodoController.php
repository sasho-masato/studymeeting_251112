<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreTodoRequest;
use App\Http\Requests\UpdateTodoRequest;
use App\Http\Resources\TodoResource;
use App\Repositories\TodoRepository;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

/**
 * TodoController
 *
 * Handles HTTP requests for Todo CRUD operations.
 * Returns JSON responses with TodoResource formatting.
 */
class TodoController extends Controller
{
    /**
     * Create a new controller instance.
     *
     * @param TodoRepository $todoRepository
     */
    public function __construct(private TodoRepository $todoRepository)
    {
    }

    /**
     * Display a listing of todos.
     * Supports filtering by completion status via query parameter.
     *
     * @param Request $request
     * @return AnonymousResourceCollection
     */
    public function index(Request $request): AnonymousResourceCollection
    {
        $filter = $request->query('filter');
        $todos = $this->todoRepository->getFiltered($filter);

        return TodoResource::collection($todos);
    }

    /**
     * Display the specified todo.
     *
     * @param int $id
     * @return JsonResponse
     */
    public function show(int $id): JsonResponse
    {
        $todo = $this->todoRepository->findById($id);

        return response()->json([
            'data' => new TodoResource($todo),
        ]);
    }

    /**
     * Store a newly created todo.
     *
     * @param StoreTodoRequest $request
     * @return JsonResponse
     */
    public function store(StoreTodoRequest $request): JsonResponse
    {
        $todo = $this->todoRepository->create($request->validated());

        return response()->json([
            'data' => new TodoResource($todo),
            'message' => 'Todoを作成しました',
        ], 201);
    }

    /**
     * Update the specified todo.
     *
     * @param UpdateTodoRequest $request
     * @param int $id
     * @return JsonResponse
     */
    public function update(UpdateTodoRequest $request, int $id): JsonResponse
    {
        $todo = $this->todoRepository->update($id, $request->validated());

        return response()->json([
            'data' => new TodoResource($todo),
            'message' => 'Todoを更新しました',
        ]);
    }

    /**
     * Remove the specified todo.
     *
     * @param int $id
     * @return JsonResponse
     */
    public function destroy(int $id): JsonResponse
    {
        $this->todoRepository->delete($id);

        return response()->json([
            'message' => 'Todoを削除しました',
        ]);
    }
}
