
export class User {
    uuid: string;
    username: string;
    email: string;
    password: string;

    constructor(username: string, email: string, password: string, uuid?: string) {
        this.uuid = uuid || crypto.randomUUID();
        this.username = username;
        this.email = email;
        this.password = password;
    }
}