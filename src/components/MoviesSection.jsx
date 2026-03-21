import { useEffect, useState, useCallback,useRef, memo } from "react";
import './css/MoviesSection.css'
import { fetchMovies } from "../hooks/useTitles.js";

const Card = memo(({ element }) => {
    const [loaded, setLoaded] = useState(false);
    return (
        <div className="card">
            <img
                src={element.primaryImage?.url}
                width={element.primaryImage?.width}
                height={element.primaryImage?.height}
                className={loaded ? "loaded" : "loading"}
                onLoad={() => setLoaded(true)}
                loading="lazy"
            />
            <div className="gradient-overlay" />
            <div className="card-label">
                <div className="card-name">{element.primaryTitle}</div>
            </div>
        </div>
    );
});

const MoviesSection = () => {
    
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [nextPageToken, setNextPageToken] = useState("");
    const [hasMore, setHasMore] = useState(true);
    const sentinelRef = useRef(null);
    const hasRun = useRef(false)

    const fetchTitles = useCallback(async () => {
        if(loading || !hasMore) return;

        setLoading(true)
        try {
            const data = await fetchMovies(nextPageToken)
            setData(prev => [...prev,...data.titles])
            setNextPageToken(data.nextPageToken);
            setHasMore(!!data.nextPageToken)
        } catch (error) {
            setError(error.message)
        } finally {
            setLoading(false)
        }
    },[nextPageToken,loading,hasMore])

    useEffect(() => {
        if(hasRun.current) return;
        hasRun.current = true
        fetchTitles()
    },[])

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                fetchTitles();
            }
        }, { threshold: 0.1 });

        if (sentinelRef.current) observer.observe(sentinelRef.current);

        return () => observer.disconnect();
    }, [fetchTitles]);

    return (
    <>
        <div className="page" style={{backgroundColor: "black"}}>
            <div className="grid">
            {data.map((element) => (
                <Card key={element.id} element={element}/>
            ))}
            </div>
            {loading && <div className="loading-spinner" />}
            {!hasMore && <p className="end-msg">You've seen everything</p>}
            <div ref={sentinelRef} style={{ height: 1 }} />
        </div>
    </>
    );
}

export default MoviesSection