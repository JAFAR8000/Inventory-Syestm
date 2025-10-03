import React, { useState } from "react";
import InputField from "../components/Inputs/InputField";
import Button from "../components/Buttons/Button";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginUserWithEmailPass } from "../firebase/Auth";
import { useNavigate } from "react-router";
import { useApp } from "../context/AppContext";
import { toast } from "react-toastify";
import {
  FiShoppingCart,
  FiTrendingUp,
  FiPackage,
  FiDollarSign,
} from "react-icons/fi";

const FormSchema = z.object({
  email: z.string().email("Please enter valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});
type formType = z.infer<typeof FormSchema>;

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { setUser } = useApp();
  const [isLoading, setIsLoading] = useState(false);
  const [isTrue, setIsTrue] = useState<boolean>(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<formType>({
    resolver: zodResolver(FormSchema),
  });

  const formSubmition = async (data: formType) => {
    try {
      setIsLoading(true);
      const user = await loginUserWithEmailPass(data.email, data.password);
      if (user) {
        localStorage.setItem("user", JSON.stringify(user?.user));
      }
      setUser(user?.user);
      toast.success("Login successful");
      navigate("/");
    } catch (error: any) {
      setIsLoading(false);
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-green-50 to-gray-50 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-[16rem] h-[16rem] bg-green-100 rounded-full -translate-x-16 -translate-y-16"></div>
      <div className="absolute bottom-0 right-0 w-[20rem] h-[20rem] bg-green-100 rounded-full translate-x-32 translate-y-32"></div>

      {/* Floating icons representing inventory features */}
      <div className="hidden md:block absolute top-1/4 left-1/4 animate-[float_6s_ease-in-out_infinite]">
        <FiShoppingCart className="text-green-300 text-4xl" />
      </div>
      <div className="hidden md:block absolute top-1/3 right-1/4 animate-[float_6s_ease-in-out_infinite_1.5s]">
        <FiTrendingUp className="text-green-300 text-4xl" />
      </div>
      <div className="hidden md:block absolute bottom-1/4 left-1/4 animate-[float_6s_ease-in-out_infinite_3s]">
        <FiPackage className="text-green-300 text-4xl" />
      </div>
      <div className="hidden md:block absolute bottom-1/3 right-1/4 animate-[float_6s_ease-in-out_infinite]">
        <FiDollarSign className="text-green-300 text-4xl" />
      </div>

      <div className="relative z-10 xl:w-1/3 lg:w-1/2 md:w-2/3 sm:w-3/4 w-full bg-white rounded-xl shadow-lg overflow-hidden border border-green-100">
        <div className="bg-gradient-to-r from-green-500 to-green-600 px-6 py-8 text-center">
          <div className="flex justify-center mb-4">
            <FiShoppingCart className="text-white text-4xl" />
          </div>
          <h1 className="text-white text-2xl font-bold">
            Inventory Management System
          </h1>
          <p className="text-green-100 text-sm mt-2">
            Streamline your business operations with our powerful inventory
            solution
          </p>
        </div>

        <form
          className="px-8 py-10 flex flex-col gap-5"
          onSubmit={handleSubmit(formSubmition)}
        >
          <div className="space-y-4">
            <InputField
              type="email"
              label="Email"
              // icon={<FiMail className="text-gray-400" />}
              {...register("email")}
              error={errors.email?.message}
            />
            <InputField
              type="password"
              label="Password"
              // icon={<FiLock className="text-gray-400" />}
              {...register("password")}
              error={errors.password?.message}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={isTrue}
                onChange={(e) => setIsTrue(e.target.checked)}
                id="remember"
                className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
              />
              <label
                htmlFor="remember"
                className="ml-2 block text-sm text-gray-700"
              >
                Remember me
              </label>
            </div>
            <button
              type="button"
              className="text-sm text-green-600 hover:text-green-500 font-medium"
              onClick={() => navigate("/forgot-password")}
            >
              Forgot password?
            </button>
          </div>

          <Button
            text={isLoading ? "Signing in..." : "Sign In"}
            className="w-full py-3 mt-2"
            // disabled={isLoading}
          />

          {/* <div className="text-center text-sm text-gray-500 mt-4">
            Don't have an account?{" "}
            <button
              type="button"
              className="text-green-600 hover:text-green-500 font-medium"
              onClick={() => navigate("/register")}
            >
              Create one
            </button>
          </div> */}
        </form>
      </div>
    </div>
  );
};

export default Login;
