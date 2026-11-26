import {FaGithub, FaInstagram, FaLinkedinIn} from "react-icons/fa";

export const PROFILE = {
    firstName: "Charith",
    lastName: "Siriwardana",
    role: "Software Engineer",
    email: "charithmihiranga453@gmail.com",
    phone: "+94778986962",
    phoneDisplay: "+(94) 77 8986 962",
    location: "Dambulla Rd, Matale, Sri Lanka",
    cvUrl: "/charith-siriwardana-cv.pdf",
    cvFileName: "Charith_Siriwardana_CV.pdf",
    github: "https://github.com/mcharith",
};

export const SOCIALS = [
    {name: "GitHub", href: PROFILE.github, icon: FaGithub},
    {name: "LinkedIn", href: "https://www.linkedin.com/in/charith-siriwardana-b796182a4/", icon: FaLinkedinIn},
    {name: "Instagram", href: "https://www.instagram.com/_charith.siriwardane_?igsh=bGdyM2V3ajlhcnFk", icon: FaInstagram},
];

export const NAV_ITEMS = [
    {name: "Home", href: "#hero"},
    {name: "About", href: "#about"},
    {name: "Skills", href: "#skills"},
    {name: "Recommendations", href: "#recommendations"},
    {name: "Certifications", href: "#certificates"},
    {name: "Projects", href: "#projects"},
    {name: "Contact", href: "#contact"},
];
