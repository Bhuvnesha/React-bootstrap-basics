import react from "react"
import { Container,Row, Col,Card, Form, Button } from "react-bootstrap"
import { useState } from "react"


const Register = () => {

const [ state, setState] = useState({
        user:{
            username:"",
            email:"",
            password:""
        }
})

let updateInput = (e) => {
    setState({
        ...state,
        user:{
            ...state.user,
            [e.target.name]:e.target.value
        }
    })
}

  let register = (e) => {
    e.preventDefault();
    console.log(state);
  }

    return (
        <>
        <pre>{JSON.stringify(state)}</pre>
            <Container>
                <Row>
                    <Col md={4} className="m-4">
                        <Card className="shadow-lg" >  
                            <Card.Title className="p-4"  style={{background:"#fdbf09"}} >Register</Card.Title>
                            <Card.Body style={{background:"#f1f1f1"}}>
                                <Form>
                                    <Form.Group className="mb-2">
                                        <Form.Control 
                                            name="username"
                                            onChange={updateInput}
                                            type="text" 
                                            placeholder="Enter Name" 
                                            />
                                    </Form.Group>
                                    <Form.Group className="mb-2">
                                        <Form.Control type="email" name="email" onChange={updateInput} placeholder="Enter Email" />
                                    </Form.Group>
                                    <Form.Group className="mb-2">
                                        <Form.Control type="password" name="password" onChange={updateInput} placeholder="Enter Password" />
                                    </Form.Group>
                                    <Form.Group className="mb-2">
                                        <Button type="submit" onClick={register} variant="warning">Register</Button>
                                    </Form.Group>
                                </Form>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </>
    )
}

export default Register;