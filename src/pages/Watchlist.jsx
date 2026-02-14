import { useEffect, useState } from "react";
import api from "../api";
import { Link } from "react-router-dom";

export default function Watchlist() {
    const [list, setList] = useState([]);

    useEffect(() => {
        api.get("/watchlist").then(res => setList(res.data));
    }, []);

    return (
        <div>
            <h2>Watchlist</h2>
            {list.map(item => (
                <div key={item._id}>
                    <Link to={`/company/${item.company}`}>
                        {item.company}
                    </Link>
                </div>
            ))}
        </div>
    );
}
