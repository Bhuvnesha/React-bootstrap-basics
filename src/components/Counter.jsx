import react from "react";
import { Card, Row, Col, Container, Button } from "react-bootstrap";
import { useState } from "react";


 const Counter = () => {

    const [count, setCount] = useState(0);

    let incr = () => {
        setCount(count+1);
    }

    let decr = () => {
        setCount(count-1);
    }

    return (
        <>
            <Container>            
                <Row>
                    <Col md={4} className="m-2"  >
                        <Card className="shadow-lg">
                            <Card.Body>
                                <Card.Title>
                                    <h1>{count}</h1>
                                </Card.Title>
                            </Card.Body>
                            <Card.Footer className="text-center">
                                <Button variant ="success" onClick={incr}  className="m-1">Increment</Button>
                                <Button variant="danger" onClick={decr} className="m-1" >Decrement</Button>
                            </Card.Footer>
                        </Card>
                    </Col>
                </Row>
            </Container>

        </>
    )
}

export default Counter;