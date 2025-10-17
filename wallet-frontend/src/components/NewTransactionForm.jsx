import { useState } from "react";
import {
  Button,
  Modal,
  TextInput,
  NumberInput,
  Select,
  Textarea,
  Group,
  Stack,
  Paper,
  ThemeIcon,
} from "@mantine/core";
import { useForm } from "@mantine/form";

export default function NewTransactionForm({ onSubmit }) {
  const [opened, setOpened] = useState(false);

  const form = useForm({
    initialValues: {
      wallet_id: 1, // Hardcoded for this test
      type: "credit",
      amount: "",
      reference: "",
      description: "",
    },
    validate: {
      amount: (value) => (value <= 0 ? "Amount must be greater than 0" : null),
      reference: (value) => (!value ? "Reference is required" : null),
    },
  });

  const handleSubmit = async (values) => {
    try {
      await onSubmit(values);
      form.reset();
      setOpened(false);
    } catch (error) {
      form.setErrors({
        amount: error.response?.data?.error || "Failed to create transaction",
      });
    }
  };

  return (
    <>
      <Button
        onClick={() => setOpened(true)}
        leftIcon={
          <ThemeIcon size="sm" variant="light">
            +
          </ThemeIcon>
        }>
        New Transaction
      </Button>

      <Modal
        opened={opened}
        onClose={() => setOpened(false)}
        title="Create New Transaction">
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Select
            label="Type"
            data={[
              { value: "credit", label: "Credit" },
              { value: "debit", label: "Debit" },
            ]}
            required
            {...form.getInputProps("type")}
          />

          <NumberInput
            label="Amount"
            required
            min={0}
            precision={2}
            {...form.getInputProps("amount")}
          />

          <TextInput
            label="Reference"
            required
            {...form.getInputProps("reference")}
          />

          <Textarea
            label="Description"
            {...form.getInputProps("description")}
          />

          <Button type="submit" mt="md" fullWidth>
            Create Transaction
          </Button>
        </form>
      </Modal>
    </>
  );
}
