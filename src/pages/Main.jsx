function Main() {
  return (
    <div className="w-full h-250 flex justify-between items-center flex-col">
      <h1 className="text-[48px] font-bold text-[#000000]">Skills</h1>
      <div className="w-full h-223.5 grid grid-cols-3 grid-rows-3 gap-4">
        <div className="w-106 h-223.5 bg-gray-300 rounded-xl row-span-4 flex flex-col justify-center items-center gap-5">
          <div className="">
            <img src="2.png" alt="" />
          </div>
          <div className="h-100 flex-col justify-start items-start py-10 px-10 flex gap-5">
            <h1 className="text-[#263238] text-[30px] font-semibold">
              Speaking
            </h1>
            <p className="text-[#8F95A5] text-[16px] font-normal flex flex-col gap-2.5">
              <span>
                Improve your English skills and confidence. Live classes and
                interactive lessons online. 20% extra free for a limited time
                only
              </span>
              <span>
                Learn English online and improve your skills through our
                high-quality courses and resources – all designed for adult
                language learners.
              </span>
            </p>
            <button className="w-57.5 h-15 bg-[#263238] rounded-lg text-[#FFFFFF] text-[18px] font-medium cursor-pointer">
              Learn more
            </button>
          </div>
        </div>
        <div className="w-106 h-132.75 bg-gray-300 rounded-xl row-span-3">
          <div className="flex justify-end items-center">
            <img src="3.png" alt="" />
          </div>
          <div className="h-60 flex-col justify-start items-start px-10 flex gap-5">
            <h1 className="text-[#263238] text-[30px] font-semibold">
              Writing
            </h1>
            <p className="text-[#8F95A5] text-[16px] font-normal flex flex-col gap-2.5">
              One of the most important and extensive areas of natural science,
              the science that studies substances, also their composition
            </p>
            <button className="w-57.5 h-15 bg-[#263238] rounded-lg text-[#FFFFFF] text-[18px] font-medium cursor-pointer">
              Learn more
            </button>
          </div>
        </div>
        <div className="w-106.5 h-132.75 bg-gray-300 rounded-xl row-span-3">
          <div className="flex justify-start items-center">
            <img src="4.png" alt="" />
          </div>
          <div className="h-60 flex-col justify-start items-start px-10 flex gap-5">
            <h1 className="text-[#263238] text-[30px] font-semibold">
              Reading
            </h1>
            <p className="text-[#8F95A5] text-[16px] font-normal flex flex-col gap-2.5">
              perception and response actions of the user resulting from the use
              and/or upcoming use of the product, system or service
            </p>
            <button className="w-57.5 h-15 bg-[#263238] rounded-lg text-[#FFFFFF] text-[18px] font-medium cursor-pointer">
              Learn more
            </button>
          </div>
        </div>
        <div className="w-217 h-86 bg-gray-300 rounded-xl col-span-2 flex justify-center items-center">
          <div className="h-full w-[45%] flex-col justify-start items-start py-10 px-10 flex gap-5">
            <h1 className="text-[#263238] text-[30px] font-semibold">
              Listening
            </h1>
            <p className="text-[#8F95A5] text-[16px] font-normal flex flex-col gap-2.5">
              Here you can find activities to practise your listening skills.
              Listening will help you to improve your understanding
            </p>
            <button className="w-57.5 h-15 bg-[#263238] rounded-lg text-[#FFFFFF] text-[18px] font-medium cursor-pointer">
              Learn more
            </button>
          </div>
          <div className="w-[55%] h-full flex justify-center items-center">
            <img src="5.png" alt="" />
          </div>
        </div>
      </div>
    </div>
  );
}
export default Main;
