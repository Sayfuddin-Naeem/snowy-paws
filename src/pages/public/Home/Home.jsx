import React, { useState } from "react";
import Loader from "../../../components/shared/Loader";

function Home() {
  const [loading, setLoading] = useState(true);
  return (
    <>
      <title>Home - Snowy Paws</title>
      <div className="">
        {
          loading ? 
            <Loader
              time={2}
              setLoading={setLoading}
              loaderSize={'w-30'}

            />
            :
            "Home"
        }
      </div>
    </>
  );
}

export default Home;
