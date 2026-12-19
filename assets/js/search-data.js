// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "Asterisks (*) denote equal contribution.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-teaching",
          title: "Teaching",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
        
          title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
        section: "Posts",
        handler: () => {
          
            window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
          
        },
      },{id: "post-displaying-external-posts-on-your-al-folio-blog",
        
          title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
          
        },
      },{id: "news-joined-the-human-centered-computer-systems-lab-at-seoul-national-university-as-an-integrated-ms-phd-student-advised-by-prof-youngki-lee",
          title: 'Joined the Human-Centered Computer Systems Lab at Seoul National University as an Integrated...',
          description: "",
          section: "News",},{id: "news-our-paper-combinational-point-sampling-for-fast-and-accurate-on-device-lidar-3d-object-detection-was-presented-at-ieee-infocom-2025",
          title: 'Our paper Combinational Point Sampling for Fast and Accurate On-Device LiDAR 3D Object...',
          description: "",
          section: "News",},{id: "news-i-started-a-visiting-research-stay-at-purdue-university-collaborating-with-neis-lab-led-by-prof-younghyun-kim-from-aug-1-to-oct-31",
          title: 'I started a visiting research stay at Purdue University, collaborating with NEIS Lab...',
          description: "",
          section: "News",},{id: "news-our-paper-spatialblend-relational-reconstruction-for-cross-space-presence-in-heterogeneous-spaces-is-accepted-to-acm-uist-2026",
          title: 'Our paper SpatialBlend: Relational Reconstruction for Cross-Space Presence in Heterogeneous Spaces is accepted...',
          description: "",
          section: "News",},{id: "news-our-paper-hirop-grasp-informed-object-pose-estimation-under-hand-occlusion-is-accepted-to-iclr-2027-check-out-the-project-page-for-more-details",
          title: 'Our paper HIROP: Grasp-Informed Object Pose Estimation under Hand Occlusion is accepted to...',
          description: "",
          section: "News",},{id: "news-our-paper-proxemic-preservation-a-framework-for-presence-translation-across-spaces-is-accepted-to-acm-chi-2027",
          title: 'Our paper Proxemic Preservation: A Framework for Presence Translation Across Spaces is accepted...',
          description: "",
          section: "News",},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/CV_Jinmyeong.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6A%69%6E%6D%79%65%6F%6E%67.%6B%69%6D@%73%6E%75.%61%63.%6B%72", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/jinbrighten", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/jinmyeong-kim-a4a309290", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
