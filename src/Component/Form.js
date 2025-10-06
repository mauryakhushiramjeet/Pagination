import React, { useContext, useState } from "react";
import { useFormik } from "formik";
import { FormSchemaValidation } from "../schema/FormSchema";
import { themeContext } from "./ThemeProvider";
import { LuEye } from "react-icons/lu";
import { LuEyeClosed } from "react-icons/lu";

const Form = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { theme, changeTheme } = useContext(themeContext);
  const intialvalues = {
    name: "",
    email: "",
    phone: "",
    password: "",
    confirm_password: "",
  };
  const { handleSubmit, errors, handleChange, values, handleBlur, touched } =
    useFormik({
      initialValues: intialvalues,
      validationSchema: FormSchemaValidation,
      onSubmit: (values, action) => {
        console.log(values);
        action.resetForm();
      },
    });
  return (
    <div
      className={`relative ${
        theme == "light"
          ? "bg-gradient-to-tr  from-[#F5D1C9] to-[#E980A7]"
          : " bg-gradient-to-tl from-[#4C81CE] to-[#6767C0]"
      }  flex justify-center items-center h-[100vh]`}
    >
      <button
        onClick={changeTheme}
        className={`px-3 absolute right-2 top-3 rounded-md ${
          theme === "light" ? "bg-white text-black" : "bg-black text-white"
        } `}
      >
        {theme == "light" ? "Dark" : "Light"}
      </button>
      <div className="bg-white p-4 max-sm:px-3 rounded-lg ">
        <div className="flex items-center justify-center mb-3 font-semibold text-xl px-16 max-sm:text-base">
          Form validation
        </div>
        <form onSubmit={handleSubmit}>
          <div className="flex flex-col gap-8">
            <div className="flex flex-col">
              <input
                type="text"
                placeholder="Name"
                name="name"
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                className="px-3 border-b font-semibold text-gray-500 border-gray-400 py-1 text-sm outline-none "
              />
              {errors.name && touched.name ? (
                <div className="text-red-700 px-3 text-sm">{errors.name}</div>
              ) : null}
            </div>
            <div className="flex flex-col">
              <input
                type="text"
                placeholder="Email"
                name="email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                className="px-3 border-b font-semibold text-gray-500 border-gray-400 py-1 text-sm outline-none "
              />
              {errors.email && touched.email ? (
                <div className="text-red-700 px-3 text-sm">{errors.email}</div>
              ) : null}
            </div>
            <div className="flex flex-col">
              <input
                type="text"
                placeholder="Phone"
                name="phone"
                value={values.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                className="px-3 border-b font-semibold text-gray-500 border-gray-400 py-1 text-sm max-sm:text-base outline-none "
              />
              {errors.phone && touched.phone ? (
                <div className="text-red-700 px-3 text-sm">{errors.phone}</div>
              ) : null}
            </div>
            <div className="flex flex-col">
              <div className="flex justify-between items-center">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="password"
                  name="password"
                  value={values.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className="px-3 border-b font-semibold text-gray-500 border-gray-400 py-1 text-sm outline-none "
                />
                {values.password && (
                  <button
                    className="border"
                    onClick={() => setShowPassword((prev) => !prev)}
                  >
                    {showPassword ? <LuEyeClosed /> : <LuEye />}
                  </button>
                )}
              </div>
              {errors.password && touched.password ? (
                <div className="text-red-700 px-3 text-sm">
                  {errors.password}
                </div>
              ) : null}
            </div>
            <div className="flex flex-col">
              <div className="flex justify-between items-center">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Confirm password"
                  name="confirm_password"
                  value={values.confirm_password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className="px-3 border-b font-semibold text-gray-500 border-gray-400 py-1 text-sm outline-none "
                />
                {values.confirm_password && (
                  <button
                    className="border"
                    onClick={() => setShowPassword((prev) => !prev)}
                  >
                    {showPassword ? <LuEyeClosed /> : <LuEye />}
                  </button>
                )}
              </div>
              {errors.confirm_password && touched.confirm_password ? (
                <div className="text-red-700 px-3 text-sm">
                  {errors.confirm_password}
                </div>
              ) : null}
            </div>
            <button
              type="submit"
              className={`px-3 font-semibold ${
                theme == "light"
                  ? "bg-gradient-to-tr  from-[#F5D1C9] to-[#E980A7] transition delay-100 duration-500 hover:scale-105 hover:bg-gradient-to-br hover:from-[#E980A7] hover:to-[#F5D1C9]"
                  : " bg-gradient-to-tl from-[#4C81CE] to-[#6767C0] transition delay-100 duration-500 hover:scale-105 hover:bg-gradient-to-br hover:from-[#4C81CE] hover:to-[#6767C0]"
              } text-white rounded-lg py-1`}
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Form;
