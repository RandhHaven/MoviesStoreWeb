// RegistersService.js - Service for handling registration-related API calls

export default class RegistersService {
  // Add registration service methods here
  static async registerUser(userData) {
    try {
      const response = await fetch('https://localhost:44312/api/RegistersUI/registerUser', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });
      return await response.json();
    } catch (error) {
      console.error('Error registering user:', error);
      throw error;
    }
  }
  
static async getuserById(userId) {
    try {
      const response = await fetch(`https://localhost:44312/api/RegistersUI/getuserById/${userId}`, {       
        method: 'GET',

        headers: {
          'Content-Type': 'application/json',
        },
      });
      return await response.json();
    } catch (error) {
      console.error('Error fetching user by ID:', error);
      throw error;
    }   
  }

  static async getUsersRegistrations() {
    try {
      const response = await fetch('https://localhost:44312/api/RegistersUI/getRegistrations', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      return await response.json();
    } catch (error) {
      console.error('Error fetching registrations:', error);
      throw error;
    }
  }
}
