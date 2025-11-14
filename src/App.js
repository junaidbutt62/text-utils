import { data } from "autoprefixer";
import react from "react";
import { useForm } from 'react-hook-form';

export default function App() {

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm()

  function onSubmit(data) {
    console.log("data submitted", data)
  }

  return (
    <>
      <div className="container">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label>First name:  </label>
            <input className="border-2 border" {...register('firstname',{required:true , maxLength:12, minLength:3})} />
          </div>
          <br />
          <div>
            <label>Middle name:  </label>
            <input className="border-2 border"{...register('middlename',{required:true , maxLength:12, minLength:3})} />
          </div>
          <br />
          <div>
            <label>Last name:  </label>
            <input className="border-2 border"{...register('lastname',{required:true , maxLength:12, minLength:3,  pattern: /^[A-Za-z]+$/i })} />
          </div>
          <br />
          <input type="submit" className=" bg-blue-900 border border-2 p-2 text-white rounded-md " />
        </form>
      </div>
    </>
  );
}
