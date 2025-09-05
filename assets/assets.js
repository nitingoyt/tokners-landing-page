import icon_tokners from "./icon_tokners.svg";
import logo_tokners from "./logo_tokners.svg";
import hero_bg from "./Hero-layer.png";
import hero_person from "./Header_person.png";

// forus images
import bg from "./whopage_layer1.png";
import image1 from "./forus_person1.png";
import image2 from "./forus_person2.png";

// difference paeg images
import bg_diff from "./chooseus.png";

const toknersData = {
  navbar: {
    logo: logo_tokners,
    icon: icon_tokners,
    menuItems: ["our team", "tokens", "connect wallet", "lightpaper"],
    sign: {
      text1: "sign in",
      text2: "sign up",
    },
  },
  hero: {
    bg: hero_bg,
    bg2: hero_person,
    smallText: "At Tokners are",
    title: "Reimagining social media through the power of the blockchain.",
    description:
      "We are creating social media 3.0 with influencers, celebrities and creators being able to launch their own digital currency by simply creating a profile with media content posted as Non fungible Tokens that can be owned and traded on the Tokners network.",
    button: {
      text: "Learn More",
      link: "#",
    },
  },
  forus: {
    bg: bg,
    section1: {
      id: "01",
      title: "For",
      highlight: "Creators",
      description:
        "Creators can gain independence through a decentralised digital currency system that is dependent on growing and engaging with the community and also their star power. They own 10-15% of the total value of the tokens minted.",
      image: image1,
    },
    section2: {
      id: "02",
      title: "For",
      highlight: "Hodlers",
      description:
        "Holding social tokens allows the individual to gain access to benefits including unreleased content, private communities, direct access to celebrity, early-access to tickets and more as well as the ability to trade with other communities in order to gain access to more creator content with early token buyers being the biggest winners as the value of the token increases with more buyers.",
      image: image2,
    },
  },
  difference: {
    title: "What makes us different?",
    bg: bg_diff,
    icon: icon_tokners,
    content: {
      para1:
        "We would only launch tokens with the express permission of the creators.",
      para2:
        "There are several thousand celebrities and creators on Twitter, TikTok, Instagram and YouTube with followings in the millions who we would be actively engaging before we go viral.",
      para3:
        "We would get them on our platform and they would see the opportunity to create a fan driven digital economy where their digital content can be traded as NFTs and their most loyal fans can have the monetary value of their creator’s currency increase significantly as they promote their digital currency across their channels while our native token holders benefit from the Tokners popularity.",
    },
  },
};

export default toknersData;
