import { get } from '../api/httpClient';

const RESOURCE = '/api/users';

export default class UsersService {
  // GET api/users -> GenericObjectDto<UserDto> ({ list: [...] })
  static getUsers(signal) {
    return get(RESOURCE, { signal });
  }
}
