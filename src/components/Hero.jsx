import { motion } from "framer-motion";
import { Container, Button } from "react-bootstrap";
// import heroImg from "/home/zakarie/zakarie-portfolio/src/assets/zakarie-image.jpeg";

export default function Hero() {
  return (
    <section className="py-5 bg-light">
      <Container className="text-center py-5">

        <motion.h1
          className="fw-bold"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Hi, I'm <span className="text-primary">Zakarie Mohamud</span>
        </motion.h1>

        <motion.p
          className="mt-3 text-muted"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Web-Developer — • Front-end • Back-end
        </motion.p>

        {/* Image Section
        <motion.div
          className="mt-4"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <img
            src={heroImg}
            alt="Zakarie"
            style={{ width: "180px", borderRadius: "50%" }}
          />
        </motion.div> */}

        <div className="mt-4">
          <Button href="#projects" variant="primary" className="me-3">
            View Projects
          </Button>
          <Button href="#contact" variant="outline-primary">
            Contact Me
          </Button>
        </div>
      </Container>
    </section>
  );
}
