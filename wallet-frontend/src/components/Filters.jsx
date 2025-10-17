import { Group, TextInput, Select, Paper } from "@mantine/core";
import { DateInput } from "@mantine/dates";

export default function Filters({ filters, onChange }) {
  return (
    <Paper withBorder radius="md" p="md" mb="xl">
      <Group spacing="md" align="flex-start">
        <TextInput
          placeholder="Search transactions..."
          placeholder="Search transactions..."
          value={filters.q}
          onChange={(e) => onChange({ q: e.target.value })}
          style={{ flex: 1 }}
        />

        <Select
          placeholder="Filter by type"
          value={filters.type}
          onChange={(value) => onChange({ type: value })}
          data={[
            { value: "", label: "All Types" },
            { value: "credit", label: "Credit" },
            { value: "debit", label: "Debit" },
          ]}
          style={{ width: 200 }}
        />

        <Group spacing="xs">
          <DateInput
            placeholder="From date"
            valueFormat="DD MMM YYYY"
            value={filters.from ? new Date(filters.from) : null}
            onChange={(date) => onChange({ from: date?.toISOString() })}
            clearable
            style={{ width: 160 }}
          />

          <DateInput
            placeholder="To date"
            valueFormat="DD MMM YYYY"
            value={filters.to ? new Date(filters.to) : null}
            onChange={(date) => onChange({ to: date?.toISOString() })}
            clearable
            style={{ width: 160 }}
          />
        </Group>
      </Group>
    </Paper>
  );
}
