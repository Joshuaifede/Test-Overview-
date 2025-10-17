import {
  Table,
  Badge,
  Text,
  Pagination,
  Loader,
  Paper,
  Center,
  Group,
} from "@mantine/core";

export default function TransactionsTable({
  transactions,
  loading,
  currentPage,
  totalPages,
  onPageChange,
}) {
  const formatAmount = (amount) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      minimumFractionDigits: 2,
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-NG", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <Center h={200}>
        <Loader size="xl" variant="dots" />
      </Center>
    );
  }

  return (
    <Paper withBorder radius="md" p="md">
      <Table striped horizontalSpacing="lg" verticalSpacing="md">
        <thead>
          <tr>
            <th>Reference</th>
            <th>Type</th>
            <th style={{ textAlign: "right" }}>Amount</th>
            <th style={{ textAlign: "right" }}>Balance After</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((transaction) => (
            <tr key={transaction.id}>
              <td>{transaction.reference}</td>
              <td>
                <Badge
                  color={transaction.type === "credit" ? "green" : "red"}
                  variant="light">
                  {transaction.type.toUpperCase()}
                </Badge>
              </td>
              <td style={{ textAlign: "right" }}>
                <Text
                  color={transaction.type === "credit" ? "green.7" : "red.7"}
                  weight={500}>
                  {formatAmount(transaction.amount)}
                </Text>
              </td>
              <td style={{ textAlign: "right" }}>
                <Text weight={500}>
                  {formatAmount(transaction.balance_after)}
                </Text>
              </td>
              <td>
                <Text size="sm" color="dimmed">
                  {formatDate(transaction.created_at)}
                </Text>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {transactions.length === 0 ? (
        <Center py="xl">
          <Text color="dimmed">No transactions found</Text>
        </Center>
      ) : (
        <Group position="center" mt="xl">
          <Pagination
            total={totalPages}
            value={currentPage}
            onChange={onPageChange}
            radius="md"
          />
        </Group>
      )}
    </Paper>
  );
}
