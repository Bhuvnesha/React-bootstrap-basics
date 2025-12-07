import react from 'react';
import { Container, Row, Col, Table } from 'react-bootstrap';
import { useState, useEffect } from 'react';
import { UserService } from '../services/UserService';

const UserList = () => {

    const [users, setUsers] = useState([]);

    useEffect(() => {
        UserService.getAllUsers().then((response) => {
            setUsers(response.data);
        })
    })


    return (
        <>
            <Container>
                <Row>
                    <h2>Users List</h2>
                    <p style={{fontStyle:"italic"}}>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Optio accusantium debitis vitae consequuntur quas ullam. Nisi consequatur dolorem fugiat magnam natus temporibus enim perspiciatis molestiae ut adipisci. Ipsum, repellendus praesentium!
                    Quo pariatur, magni reprehenderit officia quod unde ducimus magnam,  voluptates laborum eveniet aliquam optio iste perferendis nostrum! Labore, nemo.</p>
                </Row>
                <Row>
                    <Table striped bordered hover className="shadow-lg">
                        <thead>
                            <tr>
                                <th>Sl no</th>
                                <th>Name</th>
                                <th>Company</th>
                                <th>Email</th>
                                <th>Address</th>
                                <th>City</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                users.length > 0 && users.map((user, index) => (
                                    <tr key={user.id}>
                                        <td>{index + 1}</td>
                                        <td>{user.name}</td>
                                        <td>{user.company.name}</td>
                                        <td>{user.email}</td>
                                        <td>{user.address.street}</td>
                                        <td>{user.address.city}</td>
                                    </tr>
                                )
)
                            }
                        </tbody>
                    </Table>
                </Row>
                
            </Container>
        </>
    );
};

export default UserList;