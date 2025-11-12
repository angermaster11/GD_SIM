import axios from "axios";

const api = axios.create({
  baseURL:  "http://localhost:8000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

const handleLogin = async (email, password) => {
  try {
    const res = await api.post("/auth/login", { 
      email,  // backend accepts email
      password
    });
    console.log("Login response:", res);
    return res.data;
  } catch (error) {
    console.log("Login error:", error.response?.data || error.message);
    throw error;
  }
}

    // username : str | None = None
    // firstName : str | None = None
    // lastName : str | None = None 
    // email : str | None = None 
    // password : str
    // phone : Optional[str] | None = None
    // date_of_birth : str | None = None
    // gender : str | None = None 

const handleRegister = async (username, firstName, lastName, email, password, phone, date_of_birth,gender ) => {
  try {
    const res = await api.post("/auth/signup", { 
      username,
      firstName,
      lastName,
      email,  // backend accepts email
      password,
      phone,
      date_of_birth,
      gender
    });
    console.log("Register response:", res);
    return res.data;
  } catch (error) {
    console.log("Register error:", error.response?.data || error.message);
    throw error;
  }

}

export { api, handleLogin , handleRegister}