<?php

namespace App\Repositories;

use App\Models\Todo;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\ModelNotFoundException;

/**
 * TodoRepository
 *
 * Repository pattern implementation for Todo data access.
 * Handles all database operations for Todo entities.
 */
class TodoRepository
{
    /**
     * Get all todos ordered by creation date (newest first).
     *
     * @return Collection<int, Todo>
     */
    public function getAll(): Collection
    {
        return Todo::orderBy('created_at', 'desc')->get();
    }

    /**
     * Get filtered todos based on completion status.
     *
     * @param string|null $filter Filter type: 'completed', 'incomplete', or null for all
     * @return Collection<int, Todo>
     */
    public function getFiltered(?string $filter): Collection
    {
        $query = Todo::query();

        if ($filter === 'completed') {
            $query->completed();
        } elseif ($filter === 'incomplete') {
            $query->incomplete();
        }

        return $query->orderBy('created_at', 'desc')->get();
    }

    /**
     * Find a todo by ID.
     *
     * @param int $id
     * @return Todo
     * @throws ModelNotFoundException
     */
    public function findById(int $id): Todo
    {
        return Todo::findOrFail($id);
    }

    /**
     * Create a new todo.
     *
     * @param array<string, mixed> $data
     * @return Todo
     */
    public function create(array $data): Todo
    {
        return Todo::create($data);
    }

    /**
     * Update an existing todo.
     *
     * @param int $id
     * @param array<string, mixed> $data
     * @return Todo
     * @throws ModelNotFoundException
     */
    public function update(int $id, array $data): Todo
    {
        $todo = $this->findById($id);
        $todo->update($data);
        return $todo->fresh();
    }

    /**
     * Delete a todo by ID.
     *
     * @param int $id
     * @return bool
     * @throws ModelNotFoundException
     */
    public function delete(int $id): bool
    {
        $todo = $this->findById($id);
        return $todo->delete();
    }
}
