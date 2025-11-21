import { Container } from "react-bootstrap";

export default function About() {
  return (
    <section id="about" className="py-5">
      <Container>
        <h2 className="fw-bold">About Me</h2>
        <p className="mt-3 text-muted" style={{ maxWidth: "700px" }}>
          Hi — I'm Zakarie, a full-stack developer who builds fast and modern
          applications. I work with React on the frontend and Flask on the
          backend, with experience in SQLite and Postgres databases.
        </p>
      </Container>
    </section>
  );
}
