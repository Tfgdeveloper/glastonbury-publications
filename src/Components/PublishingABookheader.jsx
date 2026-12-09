import { useState, useCallback } from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";
import Lottie from "lottie-react";
import Popup from "./Popup";
import animationData from "/src/assets/Confetti Burst.json";

const HEADER_GRADIENT = "linear-gradient(144deg,#3b6635,#2d6588)";
const SUPPORT_EMAIL = "support@glastonburypublications.com";

const mailTextStyle = {
    fontFamily: "Lora, serif",
    fontSize: "16px",
    fontWeight: 700,
};

const ctaStyle = {
    borderRadius: "23.19px 23.19px 0px 23.19px",
    background: "#0A2342",
    fontFamily: "Poppins, sans-serif",
    fontWeight: 400,
    letterSpacing: "1px",
};

const lottieStyle = { height: 220, width: 220 };

const headerFade = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.8, ease: "easeOut" } },
};

const lowerFade = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 1, ease: "easeOut" } },
};

const buttonHover = {
    scale: 1.05,
    boxShadow: "0 8px 15px rgba(0,0,0,0.2)",
};

export default function PublishingBookHeader() {
    const [isPopupOpen, setIsPopupOpen] = useState(false);

    const openPopup = useCallback(() => setIsPopupOpen(true), []);
    const closePopup = useCallback(() => setIsPopupOpen(false), []);

    return (
        <motion.header
            initial="hidden"
            animate="visible"
            variants={headerFade}
            className="relative z-[999]"
        >
            <div className="hidden w-full px-4 py-3" style={{ background: HEADER_GRADIENT }}>
                <div className="max-w-[1600px] w-full mx-auto flex justify-center items-center">
                    <p className="w-full text-[18px] text-white text-center">
                        <span className="font-bold">Memorial Day Special</span>:{" "}
                        <span className="mx-2 text-[#ff3b30]">50% OFF</span> All Publishing
                        Services – Limited Time Offer!
                    </p>
                </div>
            </div>

            <motion.nav
                className="w-full bg-[#EAE9E9] shadow px-4 py-4 lg:px-16 relative z-40"
                variants={lowerFade}
            >
                <div className="flex items-center justify-between gap-4">
                    {/* Logo */}
                    <Link to="/" className="shrink-0">
                        <img
                            src="/images/Logo1.webp"
                            fetchPriority="high"
                            alt="Glastonbury Publications"
                            className="w-36 sm:w-52 lg:w-60 h-auto"
                        />
                    </Link>

                    <div className="flex items-center gap-3 sm:gap-6">
                        <a
                            href={`mailto:${SUPPORT_EMAIL}`}
                            className="group flex items-center gap-2"
                            aria-label={`Email ${SUPPORT_EMAIL}`}
                        >
                            <span
                                className="flex items-center justify-center w-9 h-9 rounded-full shrink-0"
                                style={{ background: HEADER_GRADIENT }}
                            >
                                <img
                                    src="/images/mailicon.webp"
                                    loading="lazy"
                                    width={20}
                                    height={16}
                                    alt=""
                                    className="w-5 h-4"
                                />
                            </span>
                            <span
                                className="hidden lg:inline text-[#0A2342] transition group-hover:bg-gradient-to-br group-hover:from-[#3b6635] group-hover:to-[#2d6588] group-hover:bg-clip-text group-hover:text-transparent"
                                style={mailTextStyle}
                            >
                                {SUPPORT_EMAIL}
                            </span>
                        </a>

                        {/* CTA */}
                        <div className="relative flex items-center">
                            <div className="pointer-events-none absolute inset-0 -z-10 hidden md:flex items-center justify-center scale-125">
                                <Lottie animationData={animationData} loop autoplay style={lottieStyle} />
                            </div>

                            <motion.button
                                type="button"
                                onClick={openPopup}
                                className="relative z-10 px-4 py-1.5 text-[16px] sm:px-6 sm:py-2 sm:text-[20px] font-medium text-white cursor-pointer border-none whitespace-nowrap"
                                style={ctaStyle}
                                whileHover={buttonHover}
                                transition={{ type: "spring", stiffness: 300 }}
                            >
                                Get started
                            </motion.button>
                        </div>
                    </div>
                </div>
            </motion.nav>

            <Popup isOpen={isPopupOpen} closePopup={closePopup} />
        </motion.header>
    );
}