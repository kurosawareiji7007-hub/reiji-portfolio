import { Container } from "@/components/ui/Container";
import { portfolio, roleLine } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-white/8 py-10">
      <Container>
        <p className="font-display text-base font-semibold text-foreground">
          {portfolio.name}
        </p>
        <p className="mt-1 text-sm text-muted">{roleLine}</p>
      </Container>
    </footer>
  );
}
