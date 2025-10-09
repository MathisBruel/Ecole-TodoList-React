import {User} from "./User";
import {generateToken} from "./UserToken";
import {saveUserToken} from "../Infra/LocalStorageUserRepo";

export class Users extends Array<User>{
    constructor() {
        super();
        this.push(new User("admin", "admin@admin.fr", "admin"));
        this.push(new User("user", "user@user.fr", "user"));
    }
}

export let users = new Users();

export function login(username: string, password: string): User | undefined {
    const user = users.find(user => user.username === username && user.password === password);
    if (user) {
        generateTokenAndSave(user);
    }
    return user;
}

function generateTokenAndSave(user: User): void {
    const token = generateToken(user.uuid);
    saveUserToken(token);
}