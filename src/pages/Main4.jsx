function Main4() {
  return (
    <div className="w-full h-screen flex justify-center items-center">
      <div className="flex">
        <div>
          <img src="10.png" alt="" />
        </div>
        <div className="flex flex-col my-10 gap-5 mx-20">
          <h1 className="text-[#000000] text-[48px] font-semibold">
            Contact Us
          </h1>
          <p className="text-[#8F95A5] text-[20px] font-normal">
            Discover your current English level by taking our free online
            English test.Sign up to our newsletter for learning tips and free
            resources
          </p>
          <div className="w-auto h-auto flex gap-5">
            <input
              className="w-112.5 h-20 border rounded-xl border-[#8F95A5] text-[#8F95A5] text-[18px] font-medium px-7"
              type="text"
              placeholder="Enter Your E-mail"
            />
            <button className="w-66 h-20 bg-[#263238] rounded-xl cursor-pointer text-[#FFFFFF] text-[20px] font-medium">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Main4;
