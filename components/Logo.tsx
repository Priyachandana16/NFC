/* eslint-disable @next/next/no-img-element -- one small picture, next/image adds nothing here */
export default function Logo({ height = 40 }: { height?: number }) {
  // logo-clay.webp is 530 x 168
  const width = Math.round((height * 530) / 168);
  return <img src="/brand/logo-clay.webp" alt="NFC Co." width={width} height={height} />;
}
