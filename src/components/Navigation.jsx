const Navigation = () => {
    return (
        <>
            <niv className="nav-bar">
                <div className="left-section">
                    Netflix UI
                </div>
                <div className="right-section">
                    <div className="search-section">
                        <input className="search-bar" placeholder="Title, ID, release year"></input>
                    </div>
                    <div className="signin-section">
                        <button className="signin-button">Sign-in</button>
                    </div>
                </div>
            </niv>
        </>
    )
}

export default Navigation