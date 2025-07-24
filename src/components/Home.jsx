import React from "react";
import CarouselComponent from './Carousel'
import Search from "./Search";
import Categories from './Categories'
import LatestPost from './LatestPost'

export default function Home() {
    return(
        <>
            <CarouselComponent />
            {/* <Search /> */}
            <Categories />
            <LatestPost />
        </>
    )
}