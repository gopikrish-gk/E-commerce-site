import { useState } from "react";



function Register() {
    const [inputs, setInputs] =useState ({});
    const handleChange = (e) => {
        console.log('event',e)
    const name = e.target.name;
    const value = e.target.value;
    setInputs(values => ({...values, [name]: value}))
  }
   function onSum(e) {
    e.preventDefault();
    console.log(inputs.fullname,inputs.email,inputs.pwd,inputs.confirmpwd);

  }
    return (
        <>

            <div class="register-container">
                <h2 class="register-heading">Register</h2>
                <form onSubmit={onSum}>

                <input type="text" class="register-input" placeholder="Full Name" name="fullname" value={inputs.fullname} onChange={handleChange} />

                <input type="email" class="register-input" placeholder="Email" name="email" value={inputs.email} onChange={handleChange} />

                <input type="password" class="register-input" placeholder="Password" name="pwd" value={inputs.pwd} onChange={handleChange} />

                <input type="password" class="register-input" placeholder="Confirm Password" name="confirmpwd" value={inputs.confirmpwd} onChange={handleChange} />

                <button class="register-btn">Sign Up</button>

                <a href="#" class="register-link">Already have an account? Login</a>

                <p>current values - {inputs.fullname} {inputs.email}     {inputs.pwd}  {inputs.confirmpwd} </p>
                </form>
            </div>
        </>
    )
}
export default Register;