import { Container, Form, Button } from "react-bootstrap";

export default function Contact() {
  return (
    <section id="contact" className="py-5 bg-light">
      <Container>
        <h2 className="fw-bold">Contact</h2>
        <p className="text-muted">
          Feel free to reach out if you’d like me to work with you, need a project done, or even just want to say hi.
        </p>

        <p className="text-muted">
          Email: zakarieapdul@outlook.com
        </p>

        <Form
          className="mt-3"
          style={{ maxWidth: "600px" }}
          action="https://formsubmit.co/zakarieapdul@outlook.com"
          method="POST"
        >
          {/* Optional: disable captcha */}
          <input type="hidden" name="_captcha" value="false" />
          {/* Optional: redirect after submit */}
          <input
            type="hidden"
            name="_next"
            value="https://your-portfolio-link.com/#contact"
          />

          <Form.Group className="mb-3">
            <Form.Control
              name="name"
              placeholder="Your Name"
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Control
              name="email"
              type="email"
              placeholder="Your Email"
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Control
              name="message"
              as="textarea"
              rows={4}
              placeholder="Message"
              required
            />
          </Form.Group>

          <Button type="submit" variant="primary">
            Send
          </Button>
        </Form>
      </Container>
    </section>
  );
}
