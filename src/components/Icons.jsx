const base = { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
export const ArrowUpRight = () => (<svg {...base}><path d="M7 17 17 7M8 7h9v9" /></svg>);
export const ArrowRight = () => (<svg {...base}><path d="M5 12h14M13 6l6 6-6 6" /></svg>);
export const Download = () => (<svg {...base}><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>);
export const FileText = () => (<svg {...base}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h6" /></svg>);
export const Check = () => (<svg {...base}><path d="m5 12 5 5 9-10" /></svg>);
export const Close = () => (<svg {...base} width="20" height="20"><path d="M6 6l12 12M18 6 6 18" /></svg>);
export const Chevron = ({ dir = 'left' }) => (<svg {...base} width="22" height="22"><path d={dir === 'left' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} /></svg>);
