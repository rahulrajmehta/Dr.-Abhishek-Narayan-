const fs = require('fs');

const replacements = [
  {
    file: 'src/components/About.tsx',
    replacements: [
      { from: '/gallery/img1.jpg', to: '/Images/clinic1.jpg' },
      { from: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', to: '/Images/clinic1.jpg' }
    ]
  },
  {
    file: 'src/components/WhyChooseUs.tsx',
    replacements: [
      { from: '/gallery/img6.jpg', to: '/Images/clinic2.jpg' },
      { from: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', to: '/Images/clinic2.jpg' }
    ]
  },
  {
    file: 'src/components/ChildCare.tsx',
    replacements: [
      { from: '/gallery/img2.jpg', to: '/Images/clinic3.jpg' },
      { from: '/gallery/img3.jpg', to: '/Images/clinic4.jpg' },
      { from: '/gallery/img4.jpg', to: '/Images/clinic5.jpg' },
      { from: '/gallery/img5.jpg', to: '/Images/clinic6.jpg' },
      { from: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', to: '/Images/clinic3.jpg' },
      { from: 'https://images.unsplash.com/photo-1544507888-56d73eb6046e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', to: '/Images/clinic4.jpg' },
      { from: 'https://images.unsplash.com/photo-1598256989800-fea5f67ad0af?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', to: '/Images/clinic5.jpg' },
      { from: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', to: '/Images/clinic6.jpg' }
    ]
  },
  {
    file: 'src/components/Gallery.tsx',
    replacements: [
      { from: '/gallery/img7.jpg', to: '/Images/clinic7.jpg' },
      { from: '/gallery/img8.jpg', to: '/Images/clinic8.jpg' },
      { from: '/gallery/img9.jpg', to: '/Images/clinic9.jpg' },
      { from: '/gallery/img1.jpg', to: '/Images/clinic1.jpg' },
      { from: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', to: '/Images/clinic7.jpg' },
      { from: 'https://images.unsplash.com/photo-1600170311833-c2cf5280ce49?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', to: '/Images/clinic8.jpg' },
      { from: 'https://images.unsplash.com/photo-1629909615184-74f495363b67?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', to: '/Images/clinic9.jpg' }
    ]
  }
];

for (const { file, replacements: reps } of replacements) {
  let content = fs.readFileSync(file, 'utf8');
  for (const { from, to } of reps) {
    // using split join to replace all
    content = content.split(from).join(to);
  }
  fs.writeFileSync(file, content, 'utf8');
  console.log(`Updated ${file}`);
}
