import {login} from "../Domain/Users";
import {User} from "../Domain/User";

export function onLogin(username: string, password: string) : User | undefined {
    return login(username, password);
}