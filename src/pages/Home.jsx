
import React from 'react';
import NarrativeHero from '../components/layout/NarrativeHero';
import StickySearch from '../components/layout/StickySearch';
import HotelList from '../app/hotels/components/HotelList';

function Home() {
    return (
        <main>
            <NarrativeHero />
            {/*<StickySearch />*/}
            <HotelList />
        </main>
    );
}

export default Home;
