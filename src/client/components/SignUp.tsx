import React from 'react';

const SignUp = () => {
    return (
        <div>
            <h1>Sign Up</h1>
            <div className="bg-gray-800 flex justify-between w-full rounded-5xl">
                <h2 className="font-mono text-white ">Name</h2>
            <input type="text" placeholder="Enter your name"/>
                <h2 className="font-mono text-white ">Email</h2>
                <input type="text" placeholder="Enter your email"/>
                <h2 className="font-mono text-white ">Password</h2>
                <input type="text" placeholder="Enter your password"/>

            </div>
        </div>
    );
};

export default SignUp;