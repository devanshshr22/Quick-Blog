import { createContext, useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {jwtDecode} from 'jwt-decode'; // import for decoding JWT

axios.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});


axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const navigate = useNavigate();
  const [token, setToken] = useState(null);
  const [blogs, setBlogs] = useState([]);
  const [input, setInput] = useState("");

  // Utility to validate token
  const isTokenValid = () => {
    const storedToken = localStorage.getItem("token");
    if (!storedToken) return false;

    try {
      const decoded = jwtDecode(storedToken);
      const currentTime = Date.now() / 1000;
      if (decoded.exp && decoded.exp < currentTime) {
        localStorage.removeItem('token');     // remove expired token
        delete axios.defaults.headers.common["Authorization"];
        return false;
      }
      return true;
    } catch {
      localStorage.removeItem('token');       // remove malformed token
      delete axios.defaults.headers.common["Authorization"];
      return false;
    }
  };

  const fetchBlogs = async () => {
    try {
      const { data } = await axios.get('/api/blog/all');
      data.success ? setBlogs(data.blogs) : toast.error(data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    const storedToken = localStorage.getItem("token");

    if (storedToken && isTokenValid()) {
      setToken(storedToken);
    } else {
      setToken(null);
      delete axios.defaults.headers.common["Authorization"];
    }

     fetchBlogs(); // fetch after token is set

}, []);


  const value = {
    axios,
    navigate,
    token,
    setToken,
    blogs,
    setBlogs,
    input,
    setInput,
    isTokenValid 
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => useContext(AppContext);
