import './MainBtn.css';
export default function MainBtn({ href = '#', variant = 'solid', children, ...p }) {
  return <a href={href} className={`main-btn ${variant}`} {...p}>{children}</a>;
}
