import { useEffect, useState } from "react";
import api from "../api";

export default function Dashboard() {
    const [news, setNews] = useState([]);

    useEffect(() => {
        api.get("/news/big").then(res => setNews(res.data));
    }, []);

    const saveToWatchlist = (company) => {
        api.post("/watchlist", { company });
    };

    return (
        <div>
            <h2>Big News</h2>
            {news.map(n => (
                <div key={n._id}>
                    <h3>{n.company}</h3>
                    <p>{n.headline}</p>
                    <button onClick={() => saveToWatchlist(n.company)}>
                        Save
                    </button>
                </div>
            ))}
        </div>
    );
}
