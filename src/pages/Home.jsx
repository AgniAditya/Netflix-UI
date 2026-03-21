import { Suspense } from "react"
import Navigation from "../components/Navigation"
import { lazy } from "react"

const Movies = lazy(() => import('../components/MoviesSection'))
const Hero = lazy(() => import('../components/HeroSection'))

const Home = () => {
    return (
        <>
        <Navigation/>
        <Suspense fallback={<div>Loading...</div>}><Hero/></Suspense>
        <Suspense fallback={<div>Loading...</div>}><Movies/></Suspense>
        </>
    )
}

export default Home