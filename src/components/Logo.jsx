// لوگو اصلی AMD در همه‌جا (بدون لوگوی قدیمی/۷).
export default function Logo({ variant = 'mark' }) {
  return (
    <img
      className={`logo__amd logo__amd--${variant}`}
      src={`${import.meta.env.BASE_URL}amd-logo.png`}
      alt=""
      width="1320"
      height="506"
      aria-hidden="true"
    />
  );
}
