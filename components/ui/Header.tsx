import Link from "next/link"
import LogoComp from "../other/LogoComp"

const Header = () => {
    return (
        <div className="container flex justify-between p-4">
            <div className="flex items-center gap-x-1">
                <LogoComp className="" />
                <h3>Squid</h3>
            </div>

            <div className="flex ">
                <Link
                    href="/"
                >
                    <button>Home</button>
                </Link>
                <Link href="/login">
                    <button className="primary-btn">Login</button>
                </Link>
            </div>
        </div>
    )
}

export default Header