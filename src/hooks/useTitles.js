let baseURL = "https://api.imdbapi.dev/titles"

const fetchMovies = async (nextToken) => {
    try {
        let url = baseURL
        if(nextToken.length > 0){
            url += `?pageToken=${nextToken}`;
        }
        const res = await fetch(url);
        const data = res.json()
        return data
    } catch (error) {
        throw new Error(error.message)
    }
};

const getLatestMovie = async () => {
    try {
        const res = await fetch(`${baseURL}?sortBy=SORT_BY_POPULARITY&sortOrder=ASC`)
        const data = res.json()
        return data
    } catch (error) {
        throw new Error(error.message);
    }
}

export {
    fetchMovies,
    getLatestMovie
}