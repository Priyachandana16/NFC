/* eslint-disable @next/next/no-img-element -- a tiny SVG, next/image adds nothing here */
export default function Logo({ height = 26 }: { height?: number }) {
  // logo-horizontal-blue.svg has a 3568 x 915 viewBox
  const width = Math.round((height * 3568) / 915);
  return <img src="/brand/logo-horizontal-blue.svg" alt="NFC Co." width={width} height={height} />;
}
