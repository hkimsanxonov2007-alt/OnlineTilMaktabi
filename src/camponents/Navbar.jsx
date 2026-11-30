function Navbar() {
  return (
    <div className="w-full h-17.5 flex justify-between px-5 items-center">
      <h1 className="text-[#000000] text-[36px] font-medium">
        <span>Brit</span>
        <span className="text-gray-400">lex</span>
      </h1>
      <ul className="flex justify-center items-center gap-5">
        <li className="text-[#263238] font-medium text-[20px] cursor-pointer">
          Home
        </li>
        <li className="text-[#263238] font-medium text-[20px] cursor-pointer">
          Skills
        </li>
        <li className="text-[#263238] font-medium text-[20px] cursor-pointer">
          About Us
        </li>
        <li className="text-[#263238] font-medium text-[20px] cursor-pointer">
          Pricing
        </li>
        <li className="text-[#263238] font-medium text-[20px] cursor-pointer">
          Contacts
        </li>
      </ul>
      <button className="w-60 h-full border rounded-lg text-[#000000] text-[24px] font-medium cursor-pointer">
        Let’s Talk
      </button>
    </div>
  );
}
export default Navbar;
