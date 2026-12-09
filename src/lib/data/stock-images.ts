function unsplashImage(photoId: string, width: number, height: number) {
  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&h=${height}&q=80`;
}

export const productStockImages = {
  'prod-1': {
    logo: unsplashImage('photo-1498050108023-c5249f4df085', 400, 400),
    screenshot: unsplashImage('photo-1460925895917-afdab827c52f', 1200, 675),
    gallery: [
      unsplashImage('photo-1455390582262-044cdead277a', 1200, 800),
      unsplashImage('photo-1497633762265-9d179a990aa6', 1200, 800),
      unsplashImage('photo-1521737711867-e3b97375f902', 1200, 800),
      unsplashImage('photo-1498050108023-c5249f4df085', 1200, 800),
      unsplashImage('photo-1460925895917-afdab827c52f', 1200, 800),
    ],
  },
  'prod-2': {
    logo: unsplashImage('photo-1460925895917-afdab827c52f', 400, 400),
    screenshot: unsplashImage('photo-1498050108023-c5249f4df085', 1200, 675),
    gallery: [
      unsplashImage('photo-1521737711867-e3b97375f902', 1200, 800),
      unsplashImage('photo-1455390582262-044cdead277a', 1200, 800),
      unsplashImage('photo-1497633762265-9d179a990aa6', 1200, 800),
      unsplashImage('photo-1494438639946-1ebd1d20bf85', 1200, 800),
      unsplashImage('photo-1460925895917-afdab827c52f', 1200, 800),
    ],
  },
  'prod-3': {
    logo: unsplashImage('photo-1455390582262-044cdead277a', 400, 400),
    screenshot: unsplashImage('photo-1494438639946-1ebd1d20bf85', 1200, 675),
    gallery: [
      unsplashImage('photo-1498050108023-c5249f4df085', 1200, 800),
      unsplashImage('photo-1521737711867-e3b97375f902', 1200, 800),
      unsplashImage('photo-1460925895917-afdab827c52f', 1200, 800),
    ],
  },
  'prod-4': {
    logo: unsplashImage('photo-1521737711867-e3b97375f902', 400, 400),
    screenshot: unsplashImage('photo-1455390582262-044cdead277a', 1200, 675),
    gallery: [
      unsplashImage('photo-1497633762265-9d179a990aa6', 1200, 800),
      unsplashImage('photo-1498050108023-c5249f4df085', 1200, 800),
      unsplashImage('photo-1460925895917-afdab827c52f', 1200, 800),
    ],
  },
  'prod-5': {
    logo: unsplashImage('photo-1497633762265-9d179a990aa6', 400, 400),
    screenshot: unsplashImage('photo-1490645935967-10de6ba17061', 1200, 675),
    gallery: [
      unsplashImage('photo-1455390582262-044cdead277a', 1200, 800),
      unsplashImage('photo-1494438639946-1ebd1d20bf85', 1200, 800),
      unsplashImage('photo-1521737711867-e3b97375f902', 1200, 800),
      unsplashImage('photo-1460925895917-afdab827c52f', 1200, 800),
    ],
  },
  'prod-6': {
    logo: unsplashImage('photo-1521737711867-e3b97375f902', 400, 400),
    screenshot: unsplashImage('photo-1460925895917-afdab827c52f', 1200, 675),
    gallery: [
      unsplashImage('photo-1498050108023-c5249f4df085', 1200, 800),
      unsplashImage('photo-1455390582262-044cdead277a', 1200, 800),
      unsplashImage('photo-1497633762265-9d179a990aa6', 1200, 800),
      unsplashImage('photo-1494438639946-1ebd1d20bf85', 1200, 800),
    ],
  },
};

export const businessStockImages = {
  freshfold: unsplashImage('photo-1490645935967-10de6ba17061', 400, 400),
  trailglow: unsplashImage('photo-1500530855697-b586d89ba3ee', 400, 400),
  deskbloom: unsplashImage('photo-1416879595882-3373a0480b5b', 400, 400),
  cleansip: unsplashImage('photo-1523362628745-0c100150b504', 400, 400),
  pawsense: unsplashImage('photo-1552053831-71594a27632d', 400, 400),
  looplane: unsplashImage('photo-1484154218962-a197022b5858', 400, 400),
  embersafe: unsplashImage('photo-1504197832061-98356e3dcdcf', 400, 400),
  snapserve: unsplashImage('photo-1565123409695-7b5ef63a2efb', 400, 400),
  solarnest: unsplashImage('photo-1509391366360-2e959784a276', 400, 400),
  brightsteps: unsplashImage('photo-1455390582262-044cdead277a', 400, 400),
  aquapure: unsplashImage('photo-1494438639946-1ebd1d20bf85', 400, 400),
  cloudnine: unsplashImage('photo-1616594039964-ae9021a400a0', 400, 400),
  fitform: unsplashImage('photo-1534438327276-14e5300c3a48', 400, 400),
};
