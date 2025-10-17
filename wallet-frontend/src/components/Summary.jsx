import { Paper, Text, Group, Stack, Title, ThemeIcon } from "@mantine/core";

export default function Summary({ summary }) {
  const formatAmount = (amount) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      minimumFractionDigits: 2,
    }).format(amount);
  };

  const balance = summary.total_in - summary.total_out;

  return (
    <Paper p="xl" radius="md" withBorder mb="xl">
      <Title order={2} mb="xl">
        Wallet Summary
      </Title>
      <Group position="apart" grow>
        <Paper withBorder p="md" radius="md">
          <Group position="apart">
            <Stack spacing={0}>
              <Text size="sm" color="dimmed">
                Total Income
              </Text>
              <Text size="xl" weight={700} color="green.7">
                {formatAmount(summary.total_in)}
              </Text>
            </Stack>
            <ThemeIcon size="xl" color="green" variant="light">
              ↑
            </ThemeIcon>
          </Group>
        </Paper>

        <Paper withBorder p="md" radius="md">
          <Group position="apart">
            <Stack spacing={0}>
              <Text size="sm" color="dimmed">
                Total Expenses
              </Text>
              <Text size="xl" weight={700} color="red.7">
                {formatAmount(summary.total_out)}
              </Text>
            </Stack>
            <ThemeIcon size="xl" color="red" variant="light">
              ↓
            </ThemeIcon>
          </Group>
        </Paper>

        <Paper withBorder p="md" radius="md">
          <Group position="apart">
            <Stack spacing={0}>
              <Text size="sm" color="dimmed">
                Net Balance
              </Text>
              <Text
                size="xl"
                weight={700}
                color={balance >= 0 ? "blue.7" : "red.7"}>
                {formatAmount(balance)}
              </Text>
            </Stack>
            <ThemeIcon size="xl" color="blue" variant="light">
              $
            </ThemeIcon>
          </Group>
        </Paper>
      </Group>
    </Paper>
  );
}
