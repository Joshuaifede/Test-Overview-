import { useState, useEffect } from "react";
import { Paper, Title, Text, Alert } from "@mantine/core";
import { testConnection } from "../services/api";

function APITest() {
  const [apiStatus, setApiStatus] = useState("Testing connection...");
  const [error, setError] = useState(null);

  useEffect(() => {
    testConnection()
      .then((response) => {
        setApiStatus(response.message);
        setError(null);
      })
      .catch((err) => {
        setApiStatus("Connection failed");
        setError(err.message);
      });
  }, []);

  return (
    <Paper shadow="sm" p="md" mb="xl">
      <Title order={2} mb="md">
        API Connection Test
      </Title>
      <Text size="lg">Status: {apiStatus}</Text>
      {error && (
        <Alert color="red" mt="md" title="Connection Error">
          {error}
        </Alert>
      )}
    </Paper>
  );
}

export default APITest;
