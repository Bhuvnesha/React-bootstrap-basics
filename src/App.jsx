import react from 'react';
import { Navbar, Container } from 'react-bootstrap';
import Counter  from './components/Counter';
import Register from './components/Register';
import UserList from './components/UserList';

const App = () => {

  return(
    <>
    <Navbar bg="success"  variant="dark">
      <Container>
        <Navbar.Brand href="/">React Bootstrap</Navbar.Brand>
      </Container>
    </Navbar>

    <UserList />
    

    {/* <Register /> */}


    {/* <Counter /> */}
    </>
  )
}

export default App;