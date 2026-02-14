import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api";

export default function CompanyDetails() {
    const { name } = useParams();
    const [news, setNews] = useState([]);

    useEffect(() => {
        api.get(`/news/${name}`).then(res => setNews(res.data));
    }, [name]);

    return (
        <div>
            <h2>{name} News</h2>
            {news.map(n => (
                <div key={n._id}>
                    <p>{n.headline}</p>
                    <p>{n.sentiment} | {n.impact}</p>
                </div>
            ))}
        </div>
    );
}
