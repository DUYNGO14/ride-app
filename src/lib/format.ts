export const mi = (km: number) => (Math.round(km * 0.621371 * 10) / 10).toFixed(1) + ' mi';

export const money = (n: number) => '$' + (Math.round(n * 100) / 100).toFixed(2);

export const ini = (n: string) =>
  n
    .split(' ')
    .filter(Boolean)
    .map((s) => s[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

export const fmtT = (m: number) => {
  m = ((Math.round(m) % 1440) + 1440) % 1440;
  let h = Math.floor(m / 60);
  const mm = m % 60;
  const ap = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return `${h}:${mm.toString().padStart(2, '0')} ${ap}`;
};

export const parseT = (s: string) => {
  const [hm, ap] = s.split(' ');
  let [h, m] = hm.split(':').map(Number);
  if (ap === 'PM' && h !== 12) {
    h += 12;
  } else if (ap === 'AM' && h === 12) {
    h = 0;
  }
  return h * 60 + m;
};

export const nowMinutes = () => {
  const d = new Date();
  return d.getHours() * 60 + d.getMinutes();
};

export const greetings = (first: string) => {
  const hour = new Date().getHours();
  let greeting = '';
  if (hour < 12) {
    greeting = 'Good morning';
  } else if (hour < 18) {
    greeting = 'Good afternoon';
  } else {
    greeting = 'Good evening';
  }
  return `${greeting}, ${first}!`;
};

export const mmss = (n: number) => {
  const m = Math.floor(n / 60);
  const s = n % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
};

export const phoneFmt = (s: string) => {
  const digits = s.replace(/\D/g, '');
  const match = digits.match(/^(\d{3})(\d{3})(\d{4})$/);
  if (match) {
    return `(${match[1]}) ${match[2]}-${match[3]}`;
  }
  return s;
};

export const titleCase = (s: string) => {
  return s
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
};

export const compact = (n: number) => {
  if (n >= 1e9) {
    return (n / 1e9).toFixed(1).replace(/\.0$/, '') + 'B';
  }
  if (n >= 1e6) {
    return (n / 1e6).toFixed(1).replace(/\.0$/, '') + 'M';
  }
  if (n >= 1e3) {
    return (n / 1e3).toFixed(1).replace(/\.0$/, '') + 'K';
  }
  return n.toString();
};
