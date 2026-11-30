function Main3() {
  return (
    <div className="w-full h-screen">
      <div>
        <h1 className="text-[#000000] text-[48px] font-semibold text-center">
          Pricing
        </h1>
      </div>
      <div className="w-full h-145.5 flex justify-between items-center">
        <div className="w-[32%] h-full flex-col justify-between items-center gap-5 flex">
          <div className="w-auto h-[50%]">
            <img src="7.png" alt="" />
          </div>
          <div className="h-[50%] flex flex-col gap-2.5">
            <h1 className="text-[#263238] text-[30px] font-semibold">
              Self-study online course
            </h1>
            <p className="text-[#8F95A5] text-[20px] font-normal">
              Start learning English online in live classes with qualified EC
              teachers and students from all over the world.
            </p>
            <button className="w-60 h-11.25 rounded-lg cursor-pointer bg-[#EEEEEE] flex justify-center items-center gap-2.5">
              <span className="text-[#263238] text-[30px] font-normal">
                £5.99
              </span>
              <span className="text-[#546269] text-[18px] font-normal">
                per month
              </span>
            </button>
          </div>
        </div>
        <div className="w-[32%] h-full flex-col justify-between items-center gap-5 flex">
          <div className="w-auto h-[50%]">
            <img src="8.png" alt="" />
          </div>
          <div className="h-[50%] flex flex-col gap-2.5">
            <h1 className="text-[#263238] text-[30px] font-semibold">
              Live online classes
            </h1>
            <p className="text-[#8F95A5] text-[20px] font-normal">
              Interactive group classes with expert teachers. Free 7-day trial
            </p>
            <button className="w-60 h-11.25 rounded-lg cursor-pointer bg-[#EEEEEE] flex justify-center items-center gap-2.5">
              <span className="text-[#263238] text-[30px] font-normal">
                £12.99
              </span>
              <span className="text-[#546269] text-[18px] font-normal">
                per month
              </span>
            </button>
          </div>
        </div>
        <div className="w-[32%] h-full flex-col justify-between items-center gap-5 flex">
          <div className="w-auto h-[50%]">
            <img src="9.png" alt="" />
          </div>
          <div className="h-[50%] flex flex-col gap-2.5">
            <h1 className="text-[#263238] text-[30px] font-semibold">
              Personal Tuition
            </h1>
            <p className="text-[#8F95A5] text-[20px] font-normal">
              Online one-to-one English tutoring – enjoy our first session for
              only $1
            </p>
            <button className="w-60 h-11.25 rounded-lg cursor-pointer bg-[#EEEEEE] flex justify-center items-center gap-2.5">
              <span className="text-[#263238] text-[30px] font-normal">
                £20.99
              </span>
              <span className="text-[#546269] text-[18px] font-normal">
                per month
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Main3;
