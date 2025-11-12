<?php

namespace App\Exceptions;

use Illuminate\Foundation\Exceptions\Handler as ExceptionHandler;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Throwable;

/**
 * Exception Handler
 *
 * Centralized error handling for API responses.
 * Returns consistent JSON error formats.
 */
class Handler extends ExceptionHandler
{
    /**
     * The list of the inputs that are never flashed to the session on validation exceptions.
     *
     * @var array<int, string>
     */
    protected $dontFlash = [
        'current_password',
        'password',
        'password_confirmation',
    ];

    /**
     * Register the exception handling callbacks for the application.
     */
    public function register(): void
    {
        $this->reportable(function (Throwable $e) {
            //
        });
    }

    /**
     * Render an exception into an HTTP response.
     *
     * @param \Illuminate\Http\Request $request
     * @param Throwable $e
     * @return \Symfony\Component\HttpFoundation\Response
     * @throws Throwable
     */
    public function render($request, Throwable $e)
    {
        // Handle API requests with JSON error responses
        if ($request->is('api/*') || $request->expectsJson()) {
            return $this->handleApiException($request, $e);
        }

        return parent::render($request, $e);
    }

    /**
     * Handle API exceptions and return JSON responses.
     *
     * @param \Illuminate\Http\Request $request
     * @param Throwable $e
     * @return \Illuminate\Http\JsonResponse
     */
    private function handleApiException($request, Throwable $e)
    {
        // Validation errors (422)
        if ($e instanceof ValidationException) {
            return response()->json([
                'message' => '入力内容に誤りがあります',
                'errors' => $e->errors(),
            ], 422);
        }

        // Model not found (404)
        if ($e instanceof ModelNotFoundException) {
            return response()->json([
                'message' => '指定されたリソースが見つかりません',
            ], 404);
        }

        // HTTP Not Found (404)
        if ($e instanceof NotFoundHttpException) {
            return response()->json([
                'message' => 'ページが見つかりません',
            ], 404);
        }

        // Default server error (500)
        $statusCode = method_exists($e, 'getStatusCode') ? $e->getStatusCode() : 500;

        return response()->json([
            'message' => 'サーバーエラーが発生しました',
            'error' => config('app.debug') ? $e->getMessage() : null,
        ], $statusCode);
    }
}
