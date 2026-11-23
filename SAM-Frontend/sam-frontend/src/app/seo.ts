export const seo = {
  home: {
    title: "Second Advent Ministries | Bible Prophecy & Online Evangelism",
    description:
      "Discover the hope of Jesus Christ's Second Coming with Second Advent Ministries (SAM). Explore free online Bible studies, Bible prophecy, Christian family guidance, biblical health and spiritual growth.",
  },

  sections: {
    "bible-study": {
      title: "Free Online Bible Studies | Daniel, Revelation & Prophecy",
      description:
        "Study the Bible online for free with Second Advent Ministries. Explore Daniel, Revelation, Bible prophecy, salvation, the Second Coming of Jesus and essential biblical teachings.",
    },

    family: {
      title: "Christian Family Life | Biblical Marriage & Relationships",
      description:
        "Discover biblical principles for Christian marriage, relationships, parenting and godly family living. Explore practical, Bible-based guidance for building Christ-centred homes.",
    },

    health: {
      title: "Biblical Health & Christian Wellness | SAM Health Corner",
      description:
        "Explore biblical health principles, Christian wellness, healthy living, temperance and practical lifestyle guidance inspired by Scripture and the writings of Ellen G. White.",
    },
  },

  about: {
    title: "About Second Advent Ministries | Our Mission & Beliefs",
    description:
      "Learn about Second Advent Ministries (SAM), an online evangelistic ministry proclaiming the everlasting gospel and the soon return of Jesus Christ. Discover our mission, beliefs and commitment to sharing God's Word worldwide.",
  },

  contact: {
    title: "Contact Second Advent Ministries | Get in Touch with SAM",
    description:
      "Contact Second Advent Ministries for Bible study enquiries, prayer requests, ministry partnerships and general questions. Connect with our online evangelistic ministry.",
  },

  articles: {
    title: "Christian Articles | Bible Prophecy & Biblical Living | SAM",
    description:
      "Read Bible-based articles exploring Bible prophecy, the Second Coming of Jesus, Christian faith, spiritual growth, family life and practical Christian living.",
  },
};
export const seoDefaults = {
  siteName: "Second Advent Ministries",

  siteUrl: "https://second-advent-ministries.co.ke",

  defaultTitle: seo.home.title,

  defaultDescription: seo.home.description,

  sections: {
    articles: {
      titleTemplate: "{title} | Articles | {siteName}",
      description: seo.articles.description,
    },

    "bible-study": {
      titleTemplate: "{title} | Bible Study | {siteName}",
      description: seo.sections["bible-study"].description,
    },

    family: {
      titleTemplate: "{title} | Family Life | {siteName}",
      description: seo.sections.family.description,
    },

    health: {
      titleTemplate: "{title} | Health Corner | {siteName}",
      description: seo.sections.health.description,
    },
  },
};