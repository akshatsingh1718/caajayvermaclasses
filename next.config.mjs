/** @type {import('next').NextConfig} */
export default {
  // Every page is static, so ship plain files and run no Next.js server.
  output: 'export',
  // Write each page as folder/index.html, which every web host serves without rewrite rules.
  trailingSlash: true,
  images: {
    loader: 'custom',
    loaderFile: './lib/image-loader.ts',
    deviceSizes: [750, 1000],
    imageSizes: [],
  },
};
