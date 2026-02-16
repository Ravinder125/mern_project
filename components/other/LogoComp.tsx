import Image from 'next/image'
import logo from '../../assets/logo.svg'

const LogoComp = ({ className = "" }: { className?: string }) => {
    return (
        <Image src={logo} className={"size-6" + className} alt='Website logo' />
    )
}

export default LogoComp