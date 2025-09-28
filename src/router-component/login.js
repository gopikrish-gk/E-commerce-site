import { useState } from "react";

function Login() {
    const[log,setLog]=useState({});
   const handleChange = (e) => {
        console.log('event',e)
    const name = e.target.name;
    const value = e.target.value;
    setLog(values => ({...values, [name]: value}))
  }
  function onSub(e) {
    e.preventDefault();
    console.log(log.username,log.pwd);
  }

    return (
        <>
            <div class="container1">
                <div class="login-box">
                    <div class="login-title">Login</div>
                    <form onSubmit={onSub}>
                    <input type="text" placeholder="Username" class="input-field" name="username" onChange={handleChange} value={log.username}/>
                    <input type="password" placeholder="Password" class="input-field" name="pwd" onChange={handleChange} value={log.pwd}/>
                    <button class="login-btn">Login</button>
                    <a href="#" class="forgot-link">Forgot Password?</a>
                    </form>
                </div>
            </div>
        </>
    )
}
export default Login;