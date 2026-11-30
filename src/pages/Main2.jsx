function Main2() {
  return (
    <div className="w-full h-screen flex justify-center items-center">
      <div className="w-330 h-125 flex justify-between">
        <div className="w-150 h-full flex flex-col gap-2.5 py-10 pr-20">
          <h1 className="text-[48px] text-[#000000] font-semibold">About Us</h1>
          <p className="text-[#8F95A5] text-[20px] font-medium">
            The model offers a framework for discussing problems related to the
            user's experience, as well as possible ways and means of solving
            them. Application development begins at the top level (strategy),
            where the future software product is described quite abstractly from
            the point of view of the expectations of both users and the
            customer.
          </p>
          <div className="w-[75%] h-25  flex justify-between">
            <div className="w-20 h-full flex flex-col justify-start items-center">
              <h1 className="text-[48px] text-[#2A3246] font-semibold">800</h1>
              <p className="text-[#8F95A5] text-[20px] font-normal">Pupils</p>
            </div>
            <div className="w-20 h-full flex flex-col justify-start items-center">
              <h1 className="text-[48px] text-[#2A3246] font-semibold">18</h1>
              <p className="text-[#8F95A5] text-[20px] font-normal">Teachers</p>
            </div>
            <div className="w-40 h-full flex flex-col justify-start items-center">
              <h1 className="text-[48px] text-[#2A3246] font-semibold">6</h1>
              <p className="text-[#8F95A5] text-[20px] font-normal">
                Foreign languages
              </p>
            </div>
          </div>
        </div>
        <div className="flex justify-center items-center">
          <img src="6.png" alt="" />
        </div>
      </div>
    </div>
  );
}
export default Main2;
