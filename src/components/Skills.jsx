import { Container, Badge } from "react-bootstrap";

export default function Skills() {
  const skills = ["JavaScript" ,"Python" ,"React", "Flask", "SQLite", "Postgres"];

  return (
    <section id="skills" className="py-5 bg-light">
      <Container>
        <h2 className="fw-bold">Skills</h2>
        <div className="mt-3 d-flex flex-wrap gap-3">
          {skills.map((skill) => (
            <Badge bg="primary" className="p-2 px-3" key={skill}>
              {skill}
            </Badge>
          ))}
        </div>
      </Container>
    </section>
  );
}
