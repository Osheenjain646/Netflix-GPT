import NetflixLogo from "./LogoComponents/NetflixLogo";

const Header = () => {
    return (
        <div className="absolute w-full px-8 py-4 bg-gradient-to-b from-black/80 to-transparent z-10">
            <NetflixLogo />
        </div>
    )
}
export default Header;