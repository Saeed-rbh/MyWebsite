import React from "react";
import { useSelector } from "react-redux";
import styles from "./Menu.module.css";
import WordReveal from "./WordReveal";

const fallbackContactItems = [
  { id: 1, category: "Phone Numbers", info: "+1 (416) 836 5851", link: "+14168365851" },
  { id: 2, category: "Phone Numbers", info: "+98 (919) 659 5351", link: "+989196595351" },
  { id: 3, category: "Emails", info: "Arabha@Yorku.ca", link: "Arabha@Yorku.ca" },
  { id: 4, category: "Emails", info: "Saeedarabha@outlook.com", link: "Saeedarabha@outlook.com" },
  { id: 5, category: "Social Media", info: "@saeed_rbh", link: "https://www.instagram.com/saeed_rbh/" },
  { id: 6, category: "Research Gate", info: "Saeed Arabha", link: "https://www.researchgate.net/profile/Saeed-Arabha" },
];

const categoryLabels = {
  Emails: "EMAIL",
  "Phone Numbers": "PHONE",
  "Social Media": "ELSEWHERE",
  "Research Gate": "RESEARCH",
};

const contactHref = (item) => {
  const value = (item.link || item.info || "").trim();
  if (item.category === "Phone Numbers") return `tel:${value.replace(/^tel:/i, "").replace(/\s/g, "")}`;
  if (item.category === "Emails") return `mailto:${value.replace(/^mailto:/i, "")}`;
  return /^(https?:\/\/)/i.test(value) ? value : `https://${value}`;
};

const ContactItem = () => {
  const { contactData } = useSelector((state) => state.data);
  const items = contactData?.list?.length ? contactData.list : fallbackContactItems;
  const preferredOrder = ["Emails", "Phone Numbers", "Research Gate", "Social Media"];
  const categories = [...new Set(items.map((item) => item.category))].sort((a, b) => {
    const indexA = preferredOrder.indexOf(a);
    const indexB = preferredOrder.indexOf(b);
    return (indexA < 0 ? 99 : indexA) - (indexB < 0 ? 99 : indexB);
  });

  return (
    <section className={styles.contacts} aria-labelledby="menu-contact-title">
      <p className={styles.eyebrow}><WordReveal text="LET’S TALK" delay={460} /></p>
      <h3 id="menu-contact-title"><WordReveal text="What are you" delay={540} /><br /> <WordReveal text="working on?" delay={670} /></h3>
      <div className={styles.contactGroups}>
        {categories.map((category, index) => (
          <div className={styles.contactGroup} key={category} style={{ "--item-delay": `${540 + Math.min(index, 4) * 65}ms` }}>
            <h4><WordReveal text={categoryLabels[category] || category} delay={540 + Math.min(index, 4) * 65} /></h4>
            {items.filter((item) => item.category === category).map((item, itemIndex) => {
              const href = contactHref(item);
              const external = /^https?:/i.test(href);
              return (
                <a key={item.id || `${category}-${itemIndex}`} href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
                  {item.info}
                </a>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
};

export default ContactItem;
