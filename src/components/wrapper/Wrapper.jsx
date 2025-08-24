import "./style.css"
import { Col, Container, Row } from "react-bootstrap"

const Wrapper = ({ serviceData = [] }) => {
  // If no service data is available, return null or a placeholder
  if (!serviceData || serviceData.length === 0) {
    return null
  }

  return (
    <section className="wrapper background">
      <Container>
        <Row>
          {serviceData.map((val, index) => {
            return (
              <Col md={3} sm={5} xs={9} style={{ backgroundColor: val.bg }} className="feature" key={index}>
                <div className="icon">
                  {/* Render icon based on the icon name from API */}
                  <ion-icon name={val.icon}></ion-icon>
                </div>
                <h3>{val.title}</h3>
                <p>{val.subtitle}</p>
              </Col>
            )
          })}
        </Row>
      </Container>
    </section>
  )
}

export default Wrapper;

