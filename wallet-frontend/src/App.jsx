import { MantineProvider, Container } from "@mantine/core";
import { DatesProvider } from "@mantine/dates";
import TransactionsDashboard from "./components/TransactionsDashboard";
import APITest from "./components/APITest";

function App() {
  return (
    <MantineProvider withGlobalStyles withNormalizeCSS>
      <DatesProvider>
        <Container size="lg" py="xl">
          <APITest />
          <TransactionsDashboard />
        </Container>
      </DatesProvider>
    </MantineProvider>
  );
}

export default App;
