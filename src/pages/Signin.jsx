import { useState } from "react";
import axios from 'axios';
import { Link } from "react-router-dom";

const Signin = () => {

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false
  });

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const {name, value, type, checked} = e.target

    setFormData((prev) => ({
      ...prev,
      // [e.target.name]: e.target.value
      [name]: type === "checkbox" ? checked : value
    }))
  }

  const validateField = () => {
    let newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailPattern.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.password) {
      newErrors.password = "Password is required"
    } else if (formData.password.length < 6) {
       newErrors.password = "Password must be at least 6 characters";
    }

    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validateField()

    if (Object.keys(validationErrors).length !== 0) {
      setErrors(validationErrors);
      return;
    }
      
    setErrors({});
    setLoading(true);

    try {
      const response = await axios.post(
        "https://jsonplaceholder.typicode.com/users",
        formData
      );

      console.log("Response:", response.data);
      alert("Signin successful!");

    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false)
    }
  }
  
  return (
    <div className="flex w-full min-h-screen">
      <div className="flex flex-col grow px-8 lg:px-16 py-8.5 sm:pb-9">
        <div className="w-full max-w-105 mx-auto">
          <h2 className="font-bold text-3xl sm:text-[40px] text-[#111827] max-w-102.5 mx-auto leading-[130%] tracking-[-1.4px] text-center mb-[18px]">
            Sign in
          </h2>
          <p className="text-[#445E7C] text-center text-base leading-[150%] mb-6">
            Enter your account credentials
          </p>
          <form onSubmit={handleSubmit}>
            <div className="flex flex-col gap-3.75 mb-6.5">
              <div className="flex flex-col">
                <label className="text-[#263238] font-medium text-sm leading-[150%] mb-1">
                  Email
                </label>
                <input 
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="h-11.25 w-full rounded-xs border-[0.85px] border-[#e8e8e8] bg-white px-4.25 py-3 text-[#263238] text-xs outline-none font-normal leading-[150%] focus:border focus:border-[#263238] placeholder-[#BBBBBB] transition-all"
                />
                {errors.email && (
                  <p
                    className="text-[#ff0000] font-medium text-sm leading-[150%]"
                  >
                    {errors.email}
                  </p>
                )}
              </div>
              <div className="flex flex-col">
                <label className="text-[#263238] font-medium text-sm leading-[150%] mb-1">
                  Password
                </label>
                <input 
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  className="h-11.25 w-full rounded-xs border-[0.85px] border-[#e8e8e8] bg-white px-4.25 py-3 text-[#263238] text-xs outline-none font-normal leading-[150%] focus:border focus:border-[#263238] placeholder-[#BBBBBB] transition-all"
                />
                {errors.password && (
                  <p
                    className="text-[#ff0000] font-medium text-sm leading-[150%]"
                  >
                    {errors.password}
                  </p>
                )}
              </div>
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm text-[#445E7C] cursor-pointer">
                  <input
                    type="checkbox"
                    name="remember"
                    checked={formData.remember}
                    onChange={handleChange}
                    className="w-4 h-4 accent-black cursor-pointer"
                  />
                  Remember me
                </label>
                <Link
                  to="/forgot-password"
                  className="text-[#263238] hover:text-[#445E7C] focus:text-[#445E7C] hover:underline font-medium text-sm leading-[150%] transition-all"
                >
                  Forgot password
                </Link>
              </div>
              <button className="flex items-center justify-center min-h-12 w-full rounded-[3px] py-2 px-7 leading-[100%] font-medium text-center text-sm text-white bg-black hover:bg-gradient-0068EC-00BBF9-21-76 focus:bg-gradient-0068EC-00BBF9-21-76 disabled:bg-none disabled:bg-[#D9D9D9] disabled:text-[#F9FAFB] transition-all">
                {loading ? "Signing in..." : "Sign in"}
              </button>
              <div className="text-base text-[#445E7C] font-normal leading-[150%] text-center mt-4.5">
                Don't you have an account? <Link
                  to="/signup"
                  className="text-[#263238] hover:text-[#445E7C] focus:text-[#445E7C] hover:underline font-medium text-sm leading-[150%] transition-all"
                >
                  Sign Up
                </Link>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Signin