import axios from "axios";
import { BASE_URL } from "./Base";

class Auth {
  async userLogin(email, password, notificationToUser, navigate) {
    try {
      const userData = {
        email: email,
        password: password,
      };
      const { data } = await axios.post(`${BASE_URL}/user/login`, userData);
      window.localStorage.setItem("token", data);
      navigate("/template1");
      return data;
    } catch (err) {
      console.log(err.response.data);
      notificationToUser(err.response.data);
    }
  }

  async userExist(token) {
    try {
      const userData = {
        token: token,
      };
      const { data } = await axios.post(`${BASE_URL}/user/exist`, userData);

      return data;
    } catch (err) {
      return false;
    }
  }

  async userRegister(fullname, email, password, notificationToUser) {
    try {
      const userData = {
        fullname: fullname,
        email: email,
        password: password,
      };
      const { data } = await axios.post(`${BASE_URL}/user/register`, userData);

      notificationToUser(data);

      return data;
    } catch (err) {
      console.log(err.response.data);
      notificationToUser(err.response.data);
    }
  }
}

const auth = new Auth();

export { auth };
