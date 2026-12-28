/** @type {import('next').NextConfig} */
export default {
  // Every page is static, so ship plain files and run no Next.js server.
  output: 'export',
  images: {
    loader: 'custom',
    loaderFile: './lib/image-loader.ts',
    deviceSizes: [750, 1000],
    imageSizes: [],
  },
};
