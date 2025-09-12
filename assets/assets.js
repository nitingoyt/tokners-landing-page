import icon_tokners from "./icon_tokners.svg";
import logo_tokners from "./logo_tokners.svg";
import hero_bg from "./Hero-layer.png";
import hero_person from "./Header_person.png";
import plane_icon from "./plane_icon.svg";
import timeline_png from "./timeline.jpg.png";
import rocket_img from "./rocket_png1.png";
import lauch_bg_top from "./Subtractpage2.png";
import lauch_bg_bootom from "./Subtractpage3.png";
import arrow from "./down_arrow.svg"

// forus images
import bg from "./whopage_layer1.png";
import image1 from "./forus_person1.png";
import image2 from "./forus_person2.png";

// difference page images
import bg_diff from "./chooseus.png";

// presale section
import bg_presale from "./Presale_png2.png";
import person1_presale from "./Presale_person1.png";
import person2_presale from "./Presale_person2.png";

// footer
import footer_bg from "./footer_bg2.png";
import footer_logo from "./logo_tokners_footer.svg";
import instagram from "./instagram.svg";
import twitter from "./twitter.svg";
import medium from "./medium.svg";
import github from "./github.svg";
import telegram from "./telegram.svg";
import reddit from "./reddit.svg";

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

  roadmap: {
    plane_icon: plane_icon,
    timeline_png: timeline_png,
    quarters: [
      {
        quarter: "Q1",
        year: "2021",
        items: ["Team set-up", "Launch of informational website"],
      },
      {
        quarter: "Q2",
        year: "2021",
        items: [
          "Presale and exchange listings",
          "Blockchain development and launch",
          "Launch of our MVP",
          "Influencer agency partnerships",
          "Marketing and promotion",
        ],
      },
      {
        quarter: "Q3",
        year: "2021",
        items: [
          "Celebrity, Creator and Influencer partnerships",
          "Expansion of creator communities on our platform",
          "More Marketing and promotion",
        ],
      },
      {
        quarter: "Q4",
        year: "2021",
        items: [
          "Mainstream partnerships",
          "500 active creator communities",
          "2 Million active community members",
          "More Marketing and promotion",
        ],
      },
    ],
  },
  coming: {
    title: "Tokners is coming",
    bg: lauch_bg_top,
    bg2: lauch_bg_bootom,
    rocket: rocket_img,
    paragraphs: [
      "Cryptocurrency adoption is at less than 1% of the global world population with some countries and entities actively fighting against its mass adoption and the smartest developers and nerds holding the fort.",
      "Bitcoin was the first, and it has since grown to thousands of tokens launched all aiming to do one problem or the other with some simply FOMO’ing the moment. Our goal is to bring mass adoption to the cryptocurrency space by dumb’ing it down. How do we ‘dumb’ that down? An app, with some social experience for the followers to earn from downloading an app, to enjoy the social currency of their favourite person and watch their investment rise as with other cryptocurrency project.",
      "We are trying to go to the space what internet apps did for the ‘non-consistent retail investors’. We are gamifying digital currency, bringing in popular faces instead of hard to understand projects to make this the norm and inadvertently being the ‘gateway drug’ for a lot of people to finally give this space a real look.",
      "A new digital economy is coming. People would be just as powerful as countries and creators would be paid beyond the peanuts that conventional social media platforms can offer.",
      "There would be new markets and advertisers who in the other world would not find home here. Like Kanye said, ‘Personalities would become the new currency, and services would be built on top of them’. Wait. Kanye didn’t exactly say that, but it sounds like something he would have said. He will say it.",
      "Currency is digital, it has been that way for a while now, but this time there would be no need for presidents to print the money, there would be people printing the money, and you would own it because it would make the most sense in the world.",
    ],
  },
  presale: {
    title: "Presale Details",
    title2: "How to buy",
    arrow: arrow,
    bg: lauch_bg_bootom,
    people: {
      person1: person1_presale,
      person2: person2_presale,
    },
    phases: [
      {
        id: "01",
        title: "Phase One",
        date: "01/04/2021 - 16/04/2021",
        rate: "1 BNB = 100000 Tokners",
        softCap: "5000 BNB",
        hardCap: "10000 BNB",
      },
      {
        id: "02",
        title: "Phase Two",
        date: "02/04/2021 - 10/04/2021",
        rate: "1 BNB = 100000 Tokners",
        softCap: "5000 BNB",
        hardCap: "10000 BNB",
      },
      {
        id: "03",
        title: "Phase Three",
        date: "09/04/2021 - 16/04/2021",
        rate: "1 BNB = 100000 Tokners",
        softCap: "5000 BNB",
        hardCap: "10000 BNB",
      },
    ],
    howToBuy: {
      step1:
        "First Connect your Metamask or TrustWallet to the ‘Connect Wallet’ on the Homepage.",
      step2:
        "Then send minimum of 0.1 BNB or maximum of 10 BNB to the Presale wallet.",
      step3:
        "After you will receive your Tokners to your address within 24 hours.",
    },
  },
  footer: {
    bg: footer_bg,
    logo: footer_logo,
    menuItems: ["Our Team", "Tokens", "Connect Wallet", "Lightpaper"],
    socials: [
      { name: "Twitter", link: "https://twitter.com/", icon: twitter },
      { name: "Telegram", link: "https://t.me/", icon: telegram },
      { name: "Instagram", link: "https://instagram.com/", icon: instagram },
      { name: "Medium", link: "https://medium.com/", icon: medium },
      { name: "Github", link: "https://github.com/", icon: github },
      { name: "Reddit", link: "https://reddit.com/", icon: reddit },
    ],
    copyright: "© 2021 Tokners. All rights reserved.",
    designCredit: "Design by Oleg Kulev",
  },
};

export default toknersData;
