const openEmailInbox = (email) => {
  const domain = email.split("@")[1];

  if (domain === "gmail.com") {
    window.open("https://mail.google.com", "_self");
  } else if (domain === "yahoo.com") {
    window.open("https://mail.yahoo.com", "_self");
  } else if (domain === "outlook.com" || domain === "hotmail.com") {
    window.open("https://outlook.live.com/mail", "_self");
  } else {
    window.open("https://www." + domain, "_self");
  }
};

export default openEmailInbox;
