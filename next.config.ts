import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'axjqytiijkwsoktxzmjt.supabase.co',
        port: '',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
  // Essential for the 3D Door effect
  transpilePackages: ['three', '@react-three/fiber', '@react-three/drei'],
};

export default nextConfig;