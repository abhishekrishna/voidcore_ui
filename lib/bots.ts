export const bots = [
  {
    slug: "auto-buy-bot",
    cover: "cart",
    tag:"Bot",
    name: "Auto-buy bot",
    title: "A shopping agent that books the deal before it's gone",
    summary: "Watches for your price and places the order for you.",
    intro:
      "Good deals sell out while you're still filling in your address. You set the item and the most you'll pay, and the bot goes through checkout when it matches.",
    day: [
      { time: "9:00 am", message: "Buy this if it drops below my price.", action: "Saves the item, your limit and the quantity." },
      { time: "12:00 pm", message: "Sale is live.", action: "Checks the price and starts checkout." },
      { time: "12:01 pm", message: "Did we get it?", action: "Sends the order status, or says why it failed." },
    ],
    handoff: ["The site asks you to verify with an OTP or captcha", "The price is above your limit", "Payment fails or needs approval"],
    needs: ["Product links", "Your price limit and quantity", "An account on the shopping site"],
    faqs: [
      { q: "Is an order guaranteed?", a: "No. Stock, site checks and payment steps can all stop it." },
      { q: "Will it work on any site?", a: "No. Some sites don't allow automated buying, and accounts can be blocked. We check before building." },
    ],
  },
  {
    slug: "stock-alert-bot",
    cover: "terminal",
    tag: "Script",
    name: "Stock alert bot",
    title: "Know the moment it's back in stock",
    summary: "Checks an item on your timer and pings you on Telegram.",
    intro:
      "Stop refreshing the page. The bot checks the item as often as you set, within what the site allows, and sends the status to Telegram.",
    day: [
      { time: "8:00 am", message: "Check this every 30 seconds.", action: "Starts watching and confirms on Telegram." },
      { time: "2:14 pm", message: "Any change?", action: "Back in stock. Here's the link." },
      { time: "9:00 pm", message: "Stop for today.", action: "Pauses until you start it again." },
    ],
    handoff: ["The site blocks or limits the checks", "The product page changes", "The link stops working"],
    needs: ["Product links", "How often to check", "A Telegram account"],
    faqs: [
      { q: "Can I choose the interval?", a: "Yes, in seconds. Very short intervals can get blocked, so we test what holds up." },
      { q: "Can it watch several items?", a: "Yes. Each one can have its own timer." },
    ],
  },
  {
    slug: "video-clipping-bot",
    cover: "clips",
    tag: "Automation",
    name: "Clipping bot",
    title: "Long videos in, short clips out",
    summary: "Takes videos from Telegram, cuts clips and posts them to Instagram.",
    intro:
      "Send a video on Telegram. The bot downloads it, cuts it into short clips and queues them for Instagram. Built for clipping campaigns that provide the source videos.",
    day: [
      { time: "10:00 am", message: "Here's today's video.", action: "Downloads it from Telegram." },
      { time: "10:20 am", message: "Make short clips from it.", action: "Cuts vertical clips and sends them for review." },
      { time: "6:00 pm", message: "Post the approved ones.", action: "Publishes to Instagram and reports back." },
    ],
    handoff: ["A clip needs your approval", "Instagram rejects or limits a post", "A file is too large or won't download"],
    needs: ["The campaign videos and rules", "An Instagram Business or Creator account", "Clip length and caption style"],
    faqs: [
      { q: "Will the clips get views?", a: "We can't promise that. The bot saves you the cutting and posting time." },
      { q: "Can I check clips before they go live?", a: "Yes. Nothing has to post without your approval." },
    ],
  },
];