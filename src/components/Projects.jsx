import { Container, Card, Button, Row, Col } from "react-bootstrap";

export default function Projects() {
  const projects = [
    {
      name: "Agrolink Platform",
      description:
        "A web platform connecting farmers and buyers. Built with React + Flask + SQLite/Postgres.",
      demo: "https://agrolinkapp.netlify.app/",
    },
    {
      name: "Country Population Finder",
      description:
        "A simple web app that lets users search any country and instantly get its population data. Built with HTML, CSS, and JavaScript, and deployed using GitHub Pages.",
       demo: "https://zakarie-mohamud18.github.io/phase-1-project/",
     
    }

  ];

  return (
    <section id="projects" className="py-5">
      <Container>
        <h2 className="fw-bold">Projects</h2>

        <Row className="mt-4">
          {projects.map((p, i) => (
            <Col md={6} key={i} className="mb-4">
              <Card className="shadow-sm">
                <Card.Body>
                  <Card.Title>{p.name}</Card.Title>
                  <Card.Text>{p.description}</Card.Text>
                  <Button
                    variant="outline-primary"
                    href={p.demo}
                    target="_blank"
                  >
                    Live Demo
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
