function Footer() {
  return (
    <div className="flex flex-col justify-center items-center">
      <div className="w-284 h-px bg-[#C4C4C4]"></div>
      <div className="w-full h-25 flex justify-between items-center px-10">
        <h1 className="text-[#000000] text-[36px] font-medium">
          <span>Brit</span>
          <span className="text-gray-400">lex</span>
        </h1>
        <h2 className="text-[#8F95A5] text-[24px] font-normal">
          Terms and Conditions • Privacy Policy • Cookie Policy
        </h2>
      </div>
    </div>
  );
}
export default Footer;
