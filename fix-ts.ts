import fs from 'fs';

let ActiveWorkout = fs.readFileSync('src/pages/ActiveWorkout.tsx', 'utf8');

ActiveWorkout = ActiveWorkout.replace(
  `const updatedSet = { ...s, [field]: value };`,
  `const numValue = (field === 'reps' || field === 'weight') ? (value === '' ? '' : parseFloat(value as string)) : value;
          const updatedSet = { ...s, [field]: numValue };`
).replace(
  `reps: '',\n              weight: '',`,
  `reps: '' as const,\n              weight: '' as const,`
).replace(
  `reps: '',\n              weight: newWeight,`,
  `reps: '' as const,\n              weight: newWeight,`
);

fs.writeFileSync('src/pages/ActiveWorkout.tsx', ActiveWorkout);

let Medidas = fs.readFileSync('src/pages/Medidas.tsx', 'utf8');
Medidas = Medidas.replace(
  `const numValue = localPeso === '' ? '' : parseFloat(String(localPeso));`,
  `const numValue = localPeso === '' ? ('' as const) : parseFloat(String(localPeso));`
).replace(
  `const numValue = value === '' ? '' : parseFloat(value);`,
  `const numValue = value === '' ? ('' as const) : parseFloat(value);`
);

fs.writeFileSync('src/pages/Medidas.tsx', Medidas);

