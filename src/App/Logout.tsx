import {removeUserToken} from "../Infra/LocalStorageUserRepo";

export function logout(): void {
    removeUserToken();
}

