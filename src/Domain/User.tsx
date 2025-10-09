
export class User {
    uuid: string;
    username: string;
    email: string;
    password: string;

    constructor(username: string, email: string, password: string) {
        this.uuid = crypto.randomUUID();
        this.username = username;
        this.email = email;
        this.password = password;
    }
}