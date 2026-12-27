import { Link } from 'react-router-dom';
export default function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Ceylon Holidays home">
      <img src="/mark.svg" width="60" height="60" alt="" />
      <span>
        Ceylon <small>Holidays</small>
      </span>
    </Link>
  );
}
