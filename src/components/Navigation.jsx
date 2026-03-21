import { useState, useRef, useEffect } from "react";
import './css/Navigation.css'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleUser } from "@fortawesome/free-solid-svg-icons";
import { Navigate, useNavigate } from "react-router-dom";

const Navigation = () => {
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchValue, setSearchValue] = useState("");
    const inputRef = useRef(null);
    const navigate = useNavigate();
    
    useEffect(() => {
        if (searchOpen) inputRef.current?.focus();
    }, [searchOpen]);
    
    return (
        <>
        <nav className="navbar">
            <a className="logo">NETFLIX</a>
    
            <div className="right">
                <div
                    className={`search-box${searchOpen ? " open" : ""}`}
                    onClick={() => !searchOpen && setSearchOpen(true)}
                >
                    <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                    </svg>
                    <input
                    ref={inputRef}
                    type="text"
                    placeholder="Search"
                    value={searchValue}
                    onChange={e => setSearchValue(e.target.value)}
                    onBlur={() => { if (!searchValue) setSearchOpen(false); }}
                    />
                </div>
                <div className="profile">
                    <button style={{border: "none", cursor: "pointer"}} 
                    onClick={() => navigate("/profile",{replace: true})}>
                        <FontAwesomeIcon icon={faCircleUser} style={{
                            color: "white",
                            width: "25",
                            height: "25"
                        }}/>
                    </button>
                </div>
            </div>
        </nav>
        </>
    )
}

export default Navigation