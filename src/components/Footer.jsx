import { Container } from "react-bootstrap";

export default function Footer() {
  return (
    <footer className="py-3 bg-dark text-light mt-5">
      <Container className="text-center">
        © {new Date().getFullYear()} Zakarie Mohamud |
        <a
          className="text-info ms-2"
          href="https://github.com/ZAKARIE-MOHAMUD18"
          target="_blank"
        >
          GitHub
        </a>
      </Container>
    </footer>
  );
}
