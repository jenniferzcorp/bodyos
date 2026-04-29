import fs from 'fs';

const files = [
  'src/pages/ActiveWorkout.tsx',
  'src/pages/Cargas.tsx',
  'src/pages/Dashboard.tsx',
  'src/pages/Treinos.tsx',
  'src/pages/Cardio.tsx',
  'src/pages/Rotina.tsx',
  'src/components/ErrorBoundary.tsx',
  'src/components/NotesField.tsx',
  'src/index.css'
];

files.forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  fs.writeFileSync(file, content.replace(/accent-blue/g, 'accent-orange'));
});
console.log('Replaced all accent-blue with accent-orange');
