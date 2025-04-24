import React from 'react';
import Banner from '../../Component/Banner/Banner';
import ProfileCard from '../../Component/Profile/Profile';
import Loader from '../../Component/lLoader/Loader';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
             <ProfileCard></ProfileCard>
             <Loader></Loader>
        </div>
    );
};

export default Home;