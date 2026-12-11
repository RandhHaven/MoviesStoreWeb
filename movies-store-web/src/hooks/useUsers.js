import UsersService from '../services/UsersService';
import { useApi } from './useApi';

export const useUsers = () => {
  const { data, loading, error, execute } = useApi((signal) => UsersService.getUsers(signal), []);

  return { users: data?.list ?? [], loading, error, reload: execute };
};
