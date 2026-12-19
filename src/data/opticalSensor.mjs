export const opticalSensor = {
  path: '/journal/steering-light-in-the-dark/',
  title: 'Steering Light in the Dark',
  menuLabel: 'Quantum Optics',
  label: 'Quantum optical sensor · Research in progress',
  summary: 'Can a mirror hold a beam on a fibre for 55 seconds after the alignment light switches off? Explore 29 simulations of a self-sensing graphene mirror, from the first design to the plan for bench testing.',
};

// This article keeps its original Journal URL but belongs to Articles in the site navigation.
export function isOpticalStudy(pathname) {
  return pathname.toLowerCase().replace(/\/*$/, '/') === opticalSensor.path;
}
