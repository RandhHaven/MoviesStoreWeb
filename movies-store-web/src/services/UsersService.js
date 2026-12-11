import { get, post } from '../api/httpClient';

const RESOURCE = '/api/users';

export default class UsersService {
  // GET api/users -> GenericObjectDto<UserDto> ({ list: [...] })
  static getUsers(signal) {
    return get(RESOURCE, { signal });
  }

  // POST api/users -> registra un usuario (CreateUserCommand)
  static createUser(userData) {
    return post(RESOURCE, userData);
  }
}
