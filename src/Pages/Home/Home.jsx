import React from 'react';
import Banner from '../../Component/Banner/Banner';
import ProfileCard from '../../Component/Profile/Profile';
import Loader from '../../Component/lLoader/Loader';
import Blogs from '../Blog/Blog';
const Home = () => {
    return (
        <div>
            <Banner></Banner>
             <ProfileCard></ProfileCard>
             <Loader></Loader>
              <Blogs></Blogs>
        </div>
    );
};

export default Home;