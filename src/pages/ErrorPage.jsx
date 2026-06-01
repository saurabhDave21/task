import React from 'react'
import { NavLink } from 'react-router-dom'
const ErrorPage = () => {
    return (
        <div style={{ position: "absolute", top: "50%", left: "50%", translate: ("-50%", "-50%") }}><h1>404 Not Found</h1>
            <div>
                <NavLink to="/">
                    <button style={{ padding: "8px 25px", textAlign: "center", width: "100%", background: "none", border: "2px solid white", color: "white", cursor: "pointer" }}>Back to Home</button></NavLink>
            </div>
        </div>
    )
}

export default ErrorPage