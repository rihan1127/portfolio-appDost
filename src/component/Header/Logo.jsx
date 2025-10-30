import logo from "../../assets/logo/appdost-logo.png"

const Logo=()=>{

  return(
    <>
     <div href="/" className="logo flex items-center pl-3 gap-2">
        <img src={logo} alt="logo" className="w-18 h-18 object-contain shadow-2xl" />
        <div className="logo-text flex flex-col">
          <span className="logo-name font-extrabold text-2xl text-blue-600 ">AppDost</span>
          <span className="logo-tagline text-sm font-bold  text-blue-600 uppercase">- Complete IT Solution</span>
        </div>
      </div>
    </>
  )
}
export default Logo;