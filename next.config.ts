import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // A imersão e a inscrição ficam no portal. Os parâmetros de campanha (utm_*) seguem no redirecionamento.
  async redirects() {
    return [
      {
        source: "/politica-de-privacidade",
        destination: "https://sanvalebert.com.br/privacidade/",
        permanent: false,
      },
      {
        source: "/",
        destination: "https://sanvalebert.com.br/ia-para-professores/imersao/",
        permanent: false,
      },
      {
        source: "/confirmacao",
        destination: "https://sanvalebert.com.br/ia-para-professores/imersao/",
        permanent: false,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/sanval-ebert.jpg",
        destination: "/San_10.jpg",
      },
    ];
  },
};

export default nextConfig;
