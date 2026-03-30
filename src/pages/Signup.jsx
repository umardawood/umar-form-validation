import { useState } from "react";
import axios from 'axios';
import { Link } from "react-router-dom";

const Signup = () => {

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const {name, value} = e.target

    setFormData((prev) => ({
      // ...formData,
      ...prev,
      [name]: value
    }))
  }

  const validateField = () => {
    let newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required"
    } else if (formData.firstName.trim().length < 2) {
      newErrors.firstName = "First name must be at least 2 characters"
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required"
    } else if (formData.lastName.trim().length < 2) {
      newErrors.lastName = "Last name must be at least 2 characters"
    }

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

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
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
      alert("Signup successful!");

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
            Sign up
          </h2>
          <p className="text-[#445E7C] text-center text-base leading-[150%] mb-6">
            Please fill all the fields
          </p>
          <form onSubmit={handleSubmit}>
            <div className="flex flex-col gap-3.75 mb-6.5">
              <div className="flex flex-col">
                <label className="text-[#263238] font-medium text-sm leading-[150%] mb-1">
                  First Name
                </label>
                <input 
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="h-11.25 w-full rounded-xs border-[0.85px] border-[#e8e8e8] bg-white px-4.25 py-3 text-[#263238] text-xs outline-none font-normal leading-[150%] focus:border focus:border-[#263238] placeholder-[#BBBBBB] transition-all"
                />
                {errors.firstName && (
                  <p
                    className="text-[#ff0000] font-medium text-sm leading-[150%]"
                  >
                    {errors.firstName}
                  </p>
                )}
              </div>
              <div className="flex flex-col">
                <label className="text-[#263238] font-medium text-sm leading-[150%] mb-1">
                  Last Name
                </label>
                <input 
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="h-11.25 w-full rounded-xs border-[0.85px] border-[#e8e8e8] bg-white px-4.25 py-3 text-[#263238] text-xs outline-none font-normal leading-[150%] focus:border focus:border-[#263238] placeholder-[#BBBBBB] transition-all"
                />
                {errors.lastName && (
                  <p
                    className="text-[#ff0000] font-medium text-sm leading-[150%]"
                  >
                    {errors.lastName}
                  </p>
                )}
              </div>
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
              <div className="flex flex-col">
                <label className="text-[#263238] font-medium text-sm leading-[150%] mb-1">
                  Confirm Password
                </label>
                <input 
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="h-11.25 w-full rounded-xs border-[0.85px] border-[#e8e8e8] bg-white px-4.25 py-3 text-[#263238] text-xs outline-none font-normal leading-[150%] focus:border focus:border-[#263238] placeholder-[#BBBBBB] transition-all"
                />
                {errors.confirmPassword && (
                  <p
                    className="text-[#ff0000] font-medium text-sm leading-[150%]"
                  >
                    {errors.confirmPassword}
                  </p>
                )}
              </div>
              <button
                disabled={loading}
                className="flex items-center justify-center min-h-12 w-full rounded-[3px] py-2 px-7 leading-[100%] font-medium text-center text-sm text-white bg-black hover:bg-gradient-0068EC-00BBF9-21-76 focus:bg-gradient-0068EC-00BBF9-21-76 disabled:bg-none disabled:bg-[#D9D9D9] disabled:text-[#F9FAFB] transition-all">
                {loading ? "Signing up..." : "Sign up"}
              </button>
              <div className="text-base text-[#445E7C] font-normal leading-[150%] text-center mt-4.5">
                Already have an account? <Link
                  to="/signin"
                  className="text-[#263238] hover:text-[#445E7C] focus:text-[#445E7C] hover:underline font-medium text-sm leading-[150%] transition-all"
                >
                  Sign In
                </Link>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Signup