
function ProfileCard(props) {
    return (
        <>
        <div>
            <h1>Hello, {props.name} React!</h1>
            <h2>I am {props.title} years old </h2>
            <p>Profession : {props.profession}</p>
        </div>
        </>
    );
            
}
export default ProfileCard;