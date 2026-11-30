function Header() {
  return (
    <div className="w-full h-165.25 flex">
      <div className="w-[50%] h-full p-5 flex flex-col gap-10">
        <h1 className="text-[#000000] text-[64px] font-semibold w-96">
          Learn Any Foreign Language
        </h1>
        <p className="text-[#8F95A5] text-[24px] font-medium">
          With our teachers who write a program for each student, you will be
          able to make your first sketch after the first lesson.
        </p>
        <button className="w-109.5 h-29.5 bg-[#263238] rounded-xl text-[#FFFFFF] font-medium text-[36px] cursor-pointer">
          Get started
        </button>
      </div>
      <div className="w-[50%] h-full flex justify-center items-center">
        <img src="1.png" alt="" />
      </div>
    </div>
  );
}
export default Header;
