import ProfileCard from "./ProfileCard";

export default function App() {
    return (
        <div>
            <ProfileCard 
                name="Arunoda"
                role="Developer"
                skills={8}
            />

            <ProfileCard 
                name="Pasindu"
                role="Business Analyst"
                skills={4}
            />
        </div>
    );
}