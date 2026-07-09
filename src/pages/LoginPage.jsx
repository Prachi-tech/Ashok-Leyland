import { useState } from "react";
import { Link } from "react-router-dom";
import { HiEye, HiEyeSlash } from "react-icons/hi2";

import Card from "../components/common/Card";
import Button from "../components/common/Button";
import Input from "../components/common/Input";

import logo from "../assets/images/ashok-leyland-logo.png";

function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    employeeId: "",
    password: "",
    remember: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);

    // Backend integration later
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-100 flex items-center justify-center px-6 py-12">

      <Card
        hover={false}
        className="w-full max-w-lg"
      >
        <div className="flex flex-col items-center">

          <img
            src={logo}
            alt="Ashok Leyland"
            className="h-20 mb-5"
          />

          <h1 className="text-3xl font-bold text-[#003B73]">
            Executive Login
          </h1>

          <p className="text-slate-500 mt-2 mb-8 text-center">
            Production Management System
          </p>

          <form
            onSubmit={handleSubmit}
            className="w-full space-y-6"
          >

            <Input
              label="Employee ID"
              name="employeeId"
              placeholder="Enter Employee ID"
              value={formData.employeeId}
              onChange={handleChange}
              required
            />

            <div className="relative">

              <Input
                label="Password"
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter Password"
                value={formData.password}
                onChange={handleChange}
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-[43px] text-slate-500"
              >
                {showPassword ? (
                  <HiEyeSlash size={22} />
                ) : (
                  <HiEye size={22} />
                )}
              </button>

            </div>

            <div className="flex justify-between items-center">

              <label className="flex items-center gap-2 text-sm text-slate-600">

                <input
                  type="checkbox"
                  name="remember"
                  checked={formData.remember}
                  onChange={handleChange}
                />

                Remember Me

              </label>

              <Link
                to="#"
                className="text-sm text-[#003B73] hover:underline"
              >
                Forgot Password?
              </Link>

            </div>

            <Button
              type="submit"
              fullWidth
              size="lg"
            >
              Login
            </Button>

          </form>

        </div>
      </Card>
    </div>
  );
}

export default LoginPage;