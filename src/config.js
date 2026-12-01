module.exports = {
  email: 'officialcloid@gmail.com',

  socialMedia: [
    {
      name: 'GitHub',
      url: 'https://github.com/cloid',
    },
    {
      name: 'DevPost',
      url: 'https://devpost.com/mreniva',
    },
    {
      name: 'Linkedin',
      url: 'https://www.linkedin.com/in/cloid',
    },
  ],

  navLinks: [
    {
      name: 'About',
      url: '/#about',
    },
    {
      name: 'Experience',
      url: '/#experience',
    },
    {
      name: 'Projects',
      url: '/#projects',
    },
  ],

  colors: {
    green: '#e0e0e0',
    navy: '#171717',
    darkNavy: '#121212',
  },

  srConfig: (delay = 200, viewFactor = 0.25) => ({
    origin: 'bottom',
    distance: '20px',
    duration: 500,
    delay,
    rotate: { x: 0, y: 0, z: 0 },
    opacity: 0,
    scale: 1,
    easing: 'cubic-bezier(0.645, 0.045, 0.355, 1)',
    mobile: true,
    reset: false,
    useDelay: 'always',
    viewFactor,
    viewOffset: { top: 0, right: 0, bottom: 0, left: 0 },
  }),
};
