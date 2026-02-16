import { Aside } from "./components/Aside";
import { Container } from "./components/Container";
import { Header } from "./components/Header";
import { Main } from "./components/Main";
import { SearchInput } from "./components/SearchInput";
import { Section } from "./components/Section";
import { Typography } from "./components/Typography";
import Card from "./components/Card";

export function App() {
  return (
    <Container>
      <Aside />
      <Main>
        <SearchInput
          placeholder="Procure seu dinheiro..."
          type="text"
          id="busca"
        />
        <Header>
          <Typography variant="h1">Olá, Afrânio!</Typography>
          <Typography variant="body">
            Veja como estão suas finanças hoje.
          </Typography>
        </Header>
        <Section>
          <Card>
            <Card.Header>Orçamento diário disponível:</Card.Header>
            <Card.Body>R$200</Card.Body>
          </Card>
          <Card>
            <Card.Header>Orçamento diário disponível:</Card.Header>
            <Card.Body>R$200</Card.Body>
          </Card>
          {/* <Card>
            <Card.Header>Orçamento diário disponível:</Card.Header>
            <Card.Body>R$200</Card.Body>
          </Card>
          <Card>
            <Card.Header>Orçamento diário disponível:</Card.Header>
            <Card.Body>R$200</Card.Body>
          </Card> */}
        </Section>
      </Main>
    </Container>
  );
}
