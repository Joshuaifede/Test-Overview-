import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { Container, Paper, Title, Stack, Group, Button } from "@mantine/core";
import Summary from "./Summary";
import Filters from "./Filters";
import TransactionsTable from "./TransactionsTable";
import NewTransactionForm from "./NewTransactionForm";

const API_URL = "http://localhost:8000/api";

export default function TransactionsDashboard() {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({ total_in: 0, total_out: 0 });
  const [filters, setFilters] = useState({
    q: "",
    type: "",
    from: "",
    to: "",
    page: 1,
  });
  const [loading, setLoading] = useState(false);
  const [totalPages, setTotalPages] = useState(1);

  // Generate unique IDs for transactions
  const generateId = () => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  };

  // Fetch transactions
  const fetchTransactions = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        ...filters,
        per_page: 10,
      });

      const response = await axios.get(`${API_URL}/transactions?${params}`);
      const { data, meta } = response.data;
      setTransactions(data);
      setTotalPages(meta.last_page);

      if (response.data.summary) {
        setSummary(response.data.summary);
      }
    } catch (error) {
      console.error("Error fetching transactions:", error);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  // Handle filter changes
  const handleFilterChange = (newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters, page: 1 }));
  };

  // Handle new transaction creation
  const handleNewTransaction = async (transaction) => {
    const tempId = generateId();

    // Optimistically add the transaction
    const optimisticTransaction = {
      id: tempId,
      ...transaction,
      created_at: new Date().toISOString(),
    };

    setTransactions((prev) => [optimisticTransaction, ...prev]);

    try {
      const response = await axios.post(`${API_URL}/transactions`, transaction);

      // Replace optimistic transaction with real one
      setTransactions((prev) =>
        prev.map((t) => (t.id === tempId ? response.data.data : t))
      );

      // Refresh summary
      await fetchTransactions();
    } catch (error) {
      // Remove optimistic transaction on error
      setTransactions((prev) => prev.filter((t) => t.id !== tempId));
      throw error;
    }
  };

  // Fetch transactions when filters change
  useEffect(() => {
    fetchTransactions();
  }, [filters, fetchTransactions]);

  return (
    <Container size="xl" mt="xl">
      <Title order={2} mb="xl">
        Wallet Transactions
      </Title>

      <Group position="apart" mb="xl">
        <Summary summary={summary} />
        <NewTransactionForm onSubmit={handleNewTransaction} />
      </Group>

      <Filters filters={filters} onChange={handleFilterChange} />

      <TransactionsTable
        transactions={transactions}
        loading={loading}
        onPageChange={(page) => setFilters((prev) => ({ ...prev, page }))}
      />
    </Container>
  );
}
