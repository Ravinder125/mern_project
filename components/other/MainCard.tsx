import Image, { StaticImageData } from "next/image"
import React from "react"

import firstCardImage from '../../assets/images/Ellipse 4 (1).png'
import secondImage from '../../assets/images/Ellipse 4 (2).png'
import thirdImage from '../../assets/images/Ellipse 4 (3).png'
import fourthImage from '../../assets/images/Ellipse 4.png'

import LogoComp from "./LogoComp"


const MainCard = () => {
    return (
        <div className="mt-6 grid grid-cols-3 gap-3 bg-card p-4 rounded-lg">
            <MainCardBox >
                <div className="border-b border-neutral-800 py-3">
                    <LogoComp className="size-4 opacity-13 mx-auto" />
                </div>

                <div className="mt-3 flex flex-col gap-2">
                    <SkeletonLines />
                    <SkeletonLines />
                    <SkeletonLines />
                    <SkeletonLines />
                    <SkeletonLines />
                </div>

                <div className="mt-6 w-full mx-auto">
                    <div className="w-fit mx-auto">
                        <MainCardImage img={firstCardImage} />
                    </div>

                    <div className="w-full mt-3 gap-1 flex flex-wrap justify-center">
                        <span className="w-1/3 bg-neutral-800 h-1"></span>
                        <span className="w-1/3 bg-neutral-800 h-1"></span>
                        <span className="w-1/3 bg-neutral-800 h-1"></span>
                    </div>
                </div>
            </MainCardBox>

            <div className="flex flex-col">
                <MainCardBox className="mb-3 h-35">
                    <div>
                        <div>
                            <SkeletonLines order="reverse" />
                        </div>

                        <MainCircleChart />
                    </div >
                </MainCardBox >

                <MainCardBox className="h-35">
                    <div>
                        <SkeletonLines />
                    </div>

                </MainCardBox>
            </div >


            <div className="flex flex-col h-full">
                <MainCardBox className="pb-15">

                    <SkeletonLines order="reverse" />

                    <div className="flex flex-col gap-2 mt-3">
                        <SkeletonLines img={firstCardImage} />
                        <SkeletonLines img={secondImage} />
                        <SkeletonLines img={thirdImage} />
                        <SkeletonLines img={fourthImage} />
                    </div>
                </MainCardBox>

                <MainCardBox className="h-20 mt-3"></MainCardBox>
            </div>
        </div >
    )
}

export default MainCard

export const MainCardBox = ({ children, className = "" }: { children?: React.ReactNode, className?: string }) => {
    return (
        <div className={" bg-secondary p-5 rounded-lg " + className}>
            {children}
        </div>
    )
}

export const MainCardImage = ({ img, className = "" }: { img: StaticImageData, className?: string }) => {
    return (
        <Image
            className={"size-6 " + className}
            src={img}
            alt="Main Card Image Box One "
        />
    )
}

export const SkeletonLines = ({ order = "verse", img }: { order?: "verse" | "reverse", img?: StaticImageData }) => {
    return (
        <div className="flex w-full items-center gap-x-2">
            <div className={`${order === "verse"
                ? "order-1"
                : "order-2"
                } size-4 bg-neutral-800 rounded-md flex-none`}>
                {img && (
                    <Image
                        className=""
                        src={img}
                        alt="Main Card Image"
                    />
                )}
            </div>

            <div className={`${order === "verse"
                ? "order-2"
                : "order-1"
                } grow`}>
                <div className="flex gap-2 w-full">
                    <span className="h-1 w-[80%] bg-neutral-800 "></span>
                    <span className="flex-none h-1 w-[20%] bg-neutral-800"></span>
                </div>
                <div className="flex w-full gap-2 mt-1 ">
                    <span className="h-1 w-[30%] bg-neutral-800 "></span>
                    <span className="flex-none h-1 w-[30%] bg-neutral-800"></span>
                </div>
            </div>

        </div>
    )
}

export const MainCircleChart = () => {
    return (
        <div>
            <div>
                <div></div>
            </div>
        </div>
    )
}

export const MainMeterChart = () => {
    return (
        <div>
            <div></div>

            <div>
                <div></div>
            </div>
            <div>
                <div></div>
            </div>
            <div>
                <div></div>
            </div>
            <div>
                <div></div>
            </div>
            <div>
                <div></div>
            </div>
        </div>
    )
}