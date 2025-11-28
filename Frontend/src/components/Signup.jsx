import React from "react";
import { Link } from "react-router-dom";
import Login from "./Login";
import { useForm } from "react-hook-form";

function Signup() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  const onSubmit = (data) => console.log(data)
  return (
    <>
      {/* Login modal must be rendered once globally */}
      <Login />

      <div className="flex h-screen items-center justify-center ">
        <div className="w-[400px] border shadow-xl p-6 rounded-md relative">
          <form onSubmit={handleSubmit(onSubmit)} method="dialog">
            <Link
              to="/"
              className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
            >
              ✕
            </Link>

            <h3 className="font-bold text-lg">Signup</h3>

            <div className="mt-4 flex flex-col gap-1 space-y-2">
              <span>Name</span>
              <input
                type="text"
                placeholder="Enter your Fullname"
                className="w-80 px-3 py-1 border rounded-md outline-none"
                {...register("name", { required: true })}
              />
              
              {errors.name && <span className='text-sm  text-red-500 '>This field is required</span>}
            </div>

            <div className="mt-4 flex flex-col gap-1 space-y-2">
              <span>Email</span>
              <input
                type="email"
                placeholder="Enter your Email"
                className="w-80 px-3 py-1 border rounded-md outline-none"
                {...register("email", { required: true })}
              />
              
              {errors.email && <span className='text-sm  text-red-500 '>This field is required</span>}
            </div>

            <div className="mt-4 flex flex-col gap-1 space-y-2">
              <span>Password</span>
              <input
                type="password"
                placeholder="Enter your Password"
                className="w-80 px-3 py-1 border rounded-md outline-none"
                 {...register("password", { required: true })}
              />
             
              {errors.password && <span className='text-sm  text-red-500 '>This field is required</span>}
            </div>

            <div className="flex justify-between mt-4">
              <button className="bg-pink-500 text-white rounded-md px-3 py-1 hover:bg-pink-700 duration-200">
                Signup
              </button>

              <p>
                Have an account?{" "}
                <button
                  className="underline text-blue-500"
                  onClick={() =>
                    document.getElementById("my_modal_3").showModal()
                  }
                >
                  Login
                </button>
              </p>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default Signup;