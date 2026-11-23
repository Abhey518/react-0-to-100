function ProfileCard({name, role, skills}) {
    
    const status = (skills >= 5 ? "Improving" : "Beginner");

    return (
        <div>
            <h2 style={{ color: "teal" }}> 
                {name.toUpperCase()} 
            </h2>

            <p className="role"> Role: {role} </p>

            <img 
                src="https://i.pravatar.cc/100"
                alt="Profile image"
            />

            <p>Skills learned: {skills} ({status})</p>

            <label> 
                Email <input type="email" /> 
            </label>
        </div>
    );
}

export default ProfileCard;
