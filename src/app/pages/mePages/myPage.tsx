import React from "react";
import SanD from "./Posts/MePosts/SanD";
import MySites from "./Posts/MePosts/mySites";
import End2026 from "./Posts/MePosts/end2026";

const MyPage: React.FC = () => {
  return (
    <div className="">
      <div className="w-full bg-[#c9a890] h-[5em]">
        <p className="text-5xl font-bold text-white text-center pt-3">Me</p>
      </div>
      <End2026 />
      <MySites />
      <SanD />
    </div>
  );
};

export default MyPage;
