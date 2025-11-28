import React from 'react'
import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form"

function Login() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  const onSubmit = (data) => console.log(data)

  return (
    <dialog id="my_modal_3" className="modal">
      <div className="modal-box">

        {/* CLOSE BUTTON */}
        <button
          type="button"
          className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
          onClick={() => {
            document.getElementById("my_modal_3").close();
            navigate("/");
          }}
        >
          ✕
        </button>

        <form onSubmit={handleSubmit(onSubmit)}>

          <h3 className="font-bold text-lg">Login</h3>

          {/* Email */}
          <div className='mt-4 space-y-2'>
            <span>Email</span>
            <br />
            <input
              type="email"
              placeholder="Enter your Email"
              className='w-80 px-3 py-1 border rounded-md outline-none'
              {...register("email", { required: true })}
            />
            <br />
            {errors.email && <span className='text-sm  text-red-500 '>This field is required</span>}
          </div>

          {/* Password */}
          <div className='mt-4 space-y-2'>
            <span>Password</span>
            <br />
            <input
              type="password"
              placeholder='Enter your Password'
              className='w-80 px-3 py-1 border rounded-md outline-none'
              {...register("password", { required: true })}
            />
            <br />
            {errors.password && <span className='text-sm  text-red-500 ' >This field is required</span>}
          </div>

          {/* Buttons */}
          <div className='flex justify-around mt-4'>
            <button
              type="submit"
              className='bg-pink-500 text-white rounded-md px-3 py-1 hover:bg-pink-700 duration-200'
            >
              Login
            </button>

            <p>
              Not Registered?
              <Link to="/signup" className='underline px-1 text-blue-500'>Signup</Link>
            </p>
          </div>

        </form>
      </div>
    </dialog>
  )
}

export default Login