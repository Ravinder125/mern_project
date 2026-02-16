import Image from "next/image"
import firstIcon from '../../assets/Group 155.svg'
import secondIcon from '../../assets/Group 156.svg'
import thirdIcon from '../../assets/Group 157.svg'
import fourthIcon from '../../assets/Group 158.svg'
import fifthIcon from '../../assets/Group 159.svg'
import sixthIcon from '../../assets/Group 160.svg'
import seventhIcon from '../../assets/Group 161.svg'

const Features = () => {
    return (
        <section className="container mt-20">
            <h2>Feature Boxes</h2>
            <p className="max-w-sm mt-2">A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem </p>

            <div className="grid grid-cols-3 mt-8 gap-5 ">
                <FeatureCard icon={firstIcon} />
                <FeatureCard icon={secondIcon} />
                <FeatureCard icon={thirdIcon} />
                <FeatureCard icon={fourthIcon} />
                <FeatureCard icon={fifthIcon} />
                <FeatureCard icon={sixthIcon} />
            </div>
        </section>
    )
}

export default Features

export const FeatureCard = ({ icon,
    heading = "Fully Customizable",
    para = "A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem "
}: { icon?: string, heading?: string, para?: string }) => {
    return (
        <div className="card text-center rounded-md" style={{ paddingInline: "10px" }}>
            {icon && (
                <Image
                    src={icon}
                    alt="Feature Box Icon"
                    className="size-15 mx-auto"
                />
            )}

            <h4 className="mt-6">{heading}</h4>
            <p className="mt-2 max-w-60 mx-auto">{para}</p>
        </div>
    )
}

export const CardHeader = ({ heading = "Fully Customizable", icon }:
    { heading?: string, icon?: string }) => {
    return (
        <div className="">
            {icon && (
                <Image src={icon} alt="Card Header Icon" />
            )}
            <h4>{heading}</h4>
        </div>
    )
}