import React, { useEffect, useState } from "react";

const Counter = ({ end }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1500;
    const increment = end / (duration / 10);
    const interval = setInterval(() => {
      start += increment;
      if (start >= end) {
        clearInterval(interval);
        setCount(end);
      } else {
        setCount(Math.ceil(start));
      }
    }, 10);
    return () => clearInterval(interval);
  }, [end]);

  return <>{count}+</>;
};

const StatsLayout = ({ stats }) => {
  const leftStat = stats[0];
  const rightStats = stats.slice(1);

  return (
    <div className="container Counters">
      <div className="row align-items-center">
        {/* Left Side */}
        <div className="col-12 col-md-5">
          <div className="inner_shadow d-flex align-items-center justify-content-center mx-auto">
            <div className="exp position-relative overflow-hidden">
              {/* <img
                src="/play_to_earn/anm_gif.gif"
                alt=""
                className="img-fluid anm_gif"
              /> */}
              <video
                className="w-full h-full object-cover rounded-full transition-transform duration-500  anm_gif"
                src="/play_to_earn/anm_gif.mp4"
                autoPlay
                loop
                muted
                playsInline
              />
              <div className="text-center position-relative">
                <h3>
                  <Counter end={leftStat.value} />
                </h3>
                <p className="text-black d-flex align-items-center">
                  <span className="img_bg p-2">
                    <img
                      src={leftStat.icon}
                      alt=""
                      className="img-fluid me-2"
                    />
                  </span>
                  {leftStat.label}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="col-12 col-md-7 mt-4 mt-md-0">
          <div className="row">
            {rightStats.map((item, index) => (
              <div className="col-6 mb-4" key={index}>
                <div className="inner_content rounded-3">
                  <h3 className="lh-1">
                    <Counter end={item.value} />
                  </h3>
                  <p className="mb-0 d-flex align-items-center">
                    <span className="img_bg d-none d-sm-block">
                      <img src={item.icon} alt="" className="img-fluid me-2" />
                    </span>
                    {item.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsLayout;
