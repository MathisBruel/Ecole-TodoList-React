import {User} from "./User";
import {generateToken} from "./UserToken";
import {saveUserToken} from "../Infra/LocalStorageUserRepo";

export class Users extends Array<User>{
    constructor() {
        super();
        this.push(new User("admin", "admin@admin.fr", "admin", "admin-uuid-fixed-0000"));
        this.push(new User("user", "user@user.fr", "user", "user-uuid-fixed-0000"));
        for (let i = 1; i <= 20; i++) {
            this.push(new User(`user${i}`, `user${i}@user.fr`, "user", `user${i}-uuid-fixed-${String(i).padStart(4, '0')}`));
        }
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
    const token = generateToken(user.uuid, user.username, user.email);
    saveUserToken(token);
}