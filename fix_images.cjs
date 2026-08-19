const fs = require('fs');
const path = require('path');

const fileReplacements = [
  {
    file: 'src/components/About.tsx',
    replacements: [
      { from: '"/gallery/img1.jpg"', to: '"https://images.unsplash.com/photo-1606811841689-23dfddce3e95?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"' }
    ]
  },
  {
    file: 'src/components/ChildCare.tsx',
    replacements: [
      { from: '"/gallery/img2.jpg"', to: '"https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"' },
      { from: '"/gallery/img3.jpg"', to: '"https://images.unsplash.com/photo-1544507888-56d73eb6046e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"' },
      { from: '"/gallery/img4.jpg"', to: '"https://images.unsplash.com/photo-1598256989800-fea5f67ad0af?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"' },
      { from: '"/gallery/img5.jpg"', to: '"https://images.unsplash.com/photo-1609840114035-3c981b782dfe?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"' }
    ]
  },
  {
    file: 'src/components/Gallery.tsx',
    replacements: [
      { from: '"/gallery/img7.jpg"', to: '"https://images.unsplash.com/photo-1629909613654-28e377c37b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"' },
      { from: '"/gallery/img8.jpg"', to: '"https://images.unsplash.com/photo-1600170311833-c2cf5280ce49?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"' },
      { from: '"/gallery/img9.jpg"', to: '"https://images.unsplash.com/photo-1629909615184-74f495363b67?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"' },
      { from: '"/gallery/img1.jpg"', to: '"https://images.unsplash.com/photo-1606811841689-23dfddce3e95?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"' }
    ]
  },
  {
    file: 'src/components/Hero.tsx',
    replacements: [
      { from: '"/gallery/img7.jpg"', to: '"https://images.unsplash.com/photo-1629909613654-28e377c37b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"' }
    ]
  },
  {
    file: 'src/components/WhyChooseUs.tsx',
    replacements: [
      { from: '"/gallery/img6.jpg"', to: '"https://images.unsplash.com/photo-1527613426441-4da17471b66d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"' }
    ]
  }
];

for (const { file, replacements } of fileReplacements) {
  let content = fs.readFileSync(file, 'utf8');
  for (const { from, to } of replacements) {
    content = content.replace(new RegExp(from, 'g'), to);
  }
  fs.writeFileSync(file, content, 'utf8');
  console.log(`Updated ${file}`);
}
