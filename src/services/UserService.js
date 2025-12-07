import axios from "axios";

export class UserService {
    static getAllUsers(){
        return axios.get('https://jsonplaceholder.typicode.com/users');
    }
}