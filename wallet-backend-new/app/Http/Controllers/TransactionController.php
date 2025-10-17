<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreTransactionRequest;
use App\Models\Wallet;
use App\Models\Transaction;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class TransactionController extends Controller
{
    public function index(Request $request)
    {
        $query = Transaction::query();

        // Apply filters
        if ($request->has('type')) {
            $query->where('type', $request->type);
        }

        if ($request->has('q')) {
            $search = $request->q;
            $query->where(function ($q) use ($search) {
                $q->where('reference', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }

        if ($request->has('from') && $request->has('to')) {
            $from = Carbon::parse($request->from)->startOfDay();
            $to = Carbon::parse($request->to)->endOfDay();
            $query->whereBetween('created_at', [$from, $to]);
        }

        // Get paginated results
        $perPage = $request->input('per_page', 10);
        $transactions = $query->latest()->paginate($perPage);

        // Calculate summary
        $summary = [
            'total_in' => $query->where('type', 'credit')->sum('amount'),
            'total_out' => $query->where('type', 'debit')->sum('amount'),
        ];

        return response()->json([
            'data' => $transactions,
            'summary' => $summary
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'wallet_id' => 'required|exists:wallets,id',
            'type' => 'required|in:credit,debit',
            'amount' => 'required|numeric|min:0.01',
            'reference' => 'required|string|unique:wallet_transactions,reference',
            'description' => 'nullable|string'
        ]);

        try {
            return DB::transaction(function () use ($validated) {
                $wallet = Wallet::lockForUpdate()->findOrFail($validated['wallet_id']);
                
                if ($validated['type'] === 'debit' && $wallet->balance < $validated['amount']) {
                    throw new \Exception('Insufficient balance');
                }

                $balanceChange = $validated['type'] === 'credit' ? $validated['amount'] : -$validated['amount'];
                $wallet->balance += $balanceChange;
                $wallet->save();

                $transaction = Transaction::create([
                    'wallet_id' => $validated['wallet_id'],
                    'type' => $validated['type'],
                    'amount' => $validated['amount'],
                    'reference' => $validated['reference'],
                    'description' => $validated['description'] ?? null,
                    'balance_after' => $wallet->balance
                ]);

                return response()->json([
                    'data' => $transaction,
                    'message' => 'Transaction created successfully'
                ], 201);
            });
        } catch (\Exception $e) {
            return response()->json([
                'error' => $e->getMessage()
            ], 400);
        }
    }
}