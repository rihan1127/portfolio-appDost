import Logo from "./Logo";
import NavLink from "./NavLink";

const Header=()=>{

  return (
    <>
    
      <header className="w-full h-auto flex justify-between items-center px-6 py-4 pt-[4vw] bg-white shadow-md">   
        <Logo/>
        <NavLink/>
      </header>
       
    </>
  );
}
export default Header;
