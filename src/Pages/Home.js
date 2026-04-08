import { Link, useNavigate} from "react-router-dom";

function HomePage() {
    const navigate = useNavigate();

    function navigateHandler() {
        navigate("/events");
    }

    return (
        <div>
            <h1>Home Page</h1>
            <p>Go to <Link to="/events"> the list of Events</Link></p>
            <p>Go to <button onClick={navigateHandler}> Events</button></p>
        </div>
    );
}

export default HomePage;